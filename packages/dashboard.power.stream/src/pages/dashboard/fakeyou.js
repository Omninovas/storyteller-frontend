"use strict";

const { v4: uuidv4 } = require('uuid');

const { fakeYouToken } = 'SAPI:FTK789_6096133E1D79D6FB'

/*
  Name: fetchPatiently(String url, Object params): Object
  Description: Wrapper for node-fetch which retries upon 408 and 502 error codes
  Returns: HTTP response
*/
async function fetchPatiently(url, params) {

	let response = await fetch(url, params);

	while (response.status === 408 || response.status === 502) {
		// Wait three seconds between each new request
		await new Promise(res => setTimeout(res, 3000));
		response = await fetch(url, params);
	}

	return response;
}

/*
  Name: poll(String token): String
  Description: Polls until a speech request is complete
  Returns: URL on success, error string on failure
*/
function poll(token) {
	return new Promise(async(resolve, reject) => {

		// Wait one second between each poll request
		await new Promise(res => setTimeout(res, 1000));

		// Retrieve status of current speech request
		const response = await fetchPatiently(`https://api.fakeyou.com/tts/job/${token}`, {
			method: "GET",
			headers: {
				"Authorization": fakeYouToken,
				"Accept": "application/json"
			}
		}).catch(error => {
			reject(`HTTP error! ${error.name}`);
			console.error(error);
		});
		if (!response.ok) return;

		const json = await response.json().catch(error => {
			reject("Failed to parse poll JSON!");
			console.error(error);
		});
		if (!json) return;

		if (!json.success) {
			reject(`Failed polling! ${json.error_reason}`);
			console.error(json);
			return;
		}

		switch (json.state.status) {
			case "pending":
			case "started":
			case "attempt_failed": {
				// Continue polling until success
				await poll(token).then(resolve).catch(reject);
				return;
			}
			case "complete_success": {
				// Success, return audio URL
				resolve(`https://storage.googleapis.com/vocodes-public${json.state.maybe_public_bucket_wav_audio_path}`);
				return;
			}
			case "complete_failure":
				console.log('failed')
			case "dead":
			default: {
				// Failure, stop polling
				reject(`Failed polling! ${json.state.status}`);
				console.error(json);
				return;
			}
		}
	});
}

/*
  Name: requestSpeech(String voice, String message): String
  Description: Requests speech and polls until job is complete
  Returns: URL on success, error string on failure
*/
module.exports.requestSpeech = (voice, message) => {
	return new Promise(async(resolve, reject) => {

		// Request generation of speech
		const response = await fetchPatiently("https://api.fakeyou.com/tts/inference", {
			method: "POST",
			body: JSON.stringify({
				tts_model_token: voice,
				uuid_idempotency_token: uuidv4(),
				inference_text: message
			}),
			headers: {
				"Authorization": fakeYouToken,
				"Accept": "application/json",
				"Content-Type": "application/json"
			}
		}).catch(error => {
			reject(`HTTP error! ${error.name}`);
			console.error(error);
			console.log('error name!')
		});
		if (!response.ok) return;

		const json = await response.json().catch(error => {
			reject("Failed to parse request JSON!");
			console.error(error);
			console.log('Failed voice request!')
		});
		if (!json) return;

		if (!json.success) {
			reject(`Failed voice request! ${json.error_reason}`);
			console.error(json);
			console.log('Failed voice request!')
			return;
		}

		// Poll until request has been fulfilled
		await poll(json.inference_job_token).then(resolve).catch(reject);
	});
};

/*
  Name: requestVoiceList(): Object
  Description: Fetches the latest voice list from the API
  Returns: Object on success, error string on failure
*/
function requestVoiceList() {
	return new Promise(async(resolve, reject) => {

		// Request voice list from FakeYou API
		const response = await fetchPatiently("https://api.fakeyou.com/tts/list", {
			method: "GET",
			headers: {
				"Authorization": fakeYouToken,
				"Accept": "application/json"
			}
		}).catch(reject);
		if (!response.ok) return;

		const json = await response.json().catch(reject);
		if (!json) return;

		if (!json.success) {
			reject("API was not successful!");
			return;
		}
		

		
	});
}

/*
  Name: getVoiceList(): Object
  Description: Returns the voice list, updating cache if required
  Returns: Object on success, nothing on failure
*/

// Wait 10 minutes before attempting to cache again
const minutesBetweenCaches = 10;
let voiceListCache, lastCacheMillis;

module.exports.getVoiceList = async() => {

	// Return cached version if available
	if (voiceListCache && Date.now() - lastCacheMillis < minutesBetweenCaches * 60000) {
		return voiceListCache;
	}

	// Attempt to return latest version
	const voiceList = await requestVoiceList().catch(console.error);
	if (voiceList) {
		lastCacheMillis = Date.now();
		voiceListCache = voiceList;
	}
	
	return voiceListCache;
};
