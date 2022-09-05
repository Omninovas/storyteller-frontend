import { Howl } from "howler";
const { requestSpeech, getVoiceList } = require("./fakeyou.js");
const io  = require('socket.io-client');
const socketToken = 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJ0b2tlbiI6IjRBMEJBRUFEODhFNjM4NDM1NEU3QjYxMUU1OEE0NTY0OEQzOUJEQ0Y5MTMxRjJEOTE4NzQ4NzZBNkU2OERGQTJCMTE0NUVEOEZGOUE5MUNENzBENDE2RTBEMUQ5NTNFQkFFNUYxMDI1QjM0QURFRDlDNjQ4QkUzOTUxMjVBQjNCM0Y3NDY2Rjg3MDcxMDdBRkQ3QTc3QzE4QTdCQjk1MjQwRkIyRUUyQzQ5Qzg3NUM2N0JFODI3QTBDNzEyMEMxN0MyNTVBMjI3QzJGNEIxMUU5MzdDNjM5QjAzMjVGM0FBRkI0NEYzRjk4QUQ2QkU3NzQ1RkQ3OEY3QTQiLCJyZWFkX29ubHkiOnRydWUsInByZXZlbnRfbWFzdGVyIjp0cnVlLCJ0d2l0Y2hfaWQiOiIxNjY0MjczMzgiLCJ5b3V0dWJlX2lkIjoiVUN3VUotMGpQQWxrc0JFWU5jcjlqUllBIn0.0R9_74nw916yOTAZZ4VCpXW5tvom0QvxT7aoFSLI8Zo'; //Socket token from /socket/token end point
const { pipeline } = require("stream");
const { promisify } = require("util");
const play = require('audio-play');
const load = require('audio-loader');
var voice = 'TM:8yb40ydx7t1p'

const streamlabs = io(`https://sockets.streamlabs.com?token=${socketToken}`, {transports: ['websocket']});

streamlabs.on('connect', () => console.log('Connected. Service Up And Running!'));

streamlabs.on('event', eventData => {
if(eventData.for === 'twitch_account' && eventData.type == 'subscription'){
  var subobj = eventData.message;
  var subname = subobj[0].name;
  var subamo = subobj[0].amount;
  var submessage = subobj[0].message;
  var message = submessage;
  console.log('New Sub!:');
  console.log('Sub: ' + (subname) + ' Subbed for ' + (subamo) + ' And Says: ' + (message));
  function requestSpeechFile(voice, message) {
    return new Promise(async(resolve, reject) => {
      // Launch speech request and poll until completion
      const url = await requestSpeech(voice, message).catch(reject);
      if (!url) return;
      const response = await fetch(url).catch(error => {
        reject(`HTTP error! ${error.name}`);
        console.error(error);
      });
      if (!response.ok) return;
      // Generate random temporary filename to avoid overwriting other recordings

      const URL = response.url
      console.log(URL)

    
      PlayAudio(URL);
    
        
    });
  }
  
  
      requestSpeechFile(voice, message).then(async(filePath) => {
        
        
         
        // listen for the "keypress" event
 


        // Send temporary file in new message to avoid 15 minute interaction expiry time
        }).catch(console.error);

}
if(eventData.for === 'twitch_account' && eventData.type == 'bits'){
	var bitsobj = eventData.message;
	var bitsname = bitsobj[0].name;
	var bitsamo = bitsobj[0].amount;
	var bitsmessage = bitsobj[0].message;
	var message = bitsmessage.substr(bitsmessage.indexOf(" ") + 1);;
	console.log('New Bits!:'.rainbow);
	console.log(bitsname + ' Cheered: '+ bitsamo + ' Bits and says: ' + message);
	function requestSpeechFile(voice, message) {
		return new Promise(async(resolve, reject) => {
			// Launch speech request and poll until completion
			const url = await requestSpeech(voice, message).catch(reject);
			if (!url) return;
			const response = await fetch(url).catch(error => {
				reject(`HTTP error! ${error.name}`);
				console.error(error);
			});
			if (!response.ok) return;
			const URL = response.url
			PlayAudio(URL);
	
			// Generate random temporary filename to avoid overwriting other recordings
		
			
		});
	}
	
	
	
			requestSpeechFile(voice, message).then(async(filePath) => {
				// listen for the "keypress" event



				// Send temporary file in new message to avoid 15 minute interaction expiry time
				}).catch(console.error);

}
if(eventData.for === 'streamlabs' && eventData.type == 'donation'){
  var donobj = eventData.message;
  var dononame = donobj[0].name;
  var donoamo = donobj[0].amount;
  var donomessage = donobj[0].message;
  var message = donomessage;
  console.log('New Donation!:'.rainbow);
	console.log(dononame + ' Donated: ' + donoamo + ' and says: ' + message);

function requestSpeechFile(voice, message) {
return new Promise(async(resolve, reject) => {
	// Launch speech request and poll until completion
	const url = await requestSpeech(voice, message).catch(reject);
	if (!url) return;
	const response = await fetch(url).catch(error => {
		reject(`HTTP error! ${error.name}`);
		console.error(error);
	});
	if (!response.ok) return;

	// Generate random temporary filename to avoid overwriting other recordings
	const URL = response.url
	console.log(URL)

  
	PlayAudio(URL);
	
  
	
});
}



	requestSpeechFile(voice, message).then(async(filePath) => {
// listen for the "keypress" event


		// Send temporary file in new message to avoid 15 minute interaction expiry time

		}).catch(console.error);
		
	
};
})

function PlayAudio (URL){

	let Alert = new Howl({
		src: [URL]
	  });
	  Alert.play();

	

}
