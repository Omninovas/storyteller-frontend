import { ApiConfig } from "../ApiConfig";


export interface EnqueueVoiceConversionRequest {
  uuid_idempotency_token: string,
  voice_conversion_model_token: string,
  source_media_token: string,
  // TODO: TEMPORARY FLAG FOR DEMOS
  // is_storyteller_demo?: boolean,
}

export interface EnqueueVoiceConversionSuccess {
  inference_job_token: string,
}

export interface EnqueueVoiceConversionError {
  error: EnqueueVoiceConversionErrorType,
}

export enum EnqueueVoiceConversionErrorType {
  BadRequest,
  NotFound,
  TooManyRequests,
  ServerError,
  UnknownError,
}

export type EnqueueVoiceConversionResponse = EnqueueVoiceConversionSuccess | EnqueueVoiceConversionError; 

export function EnqueueVoiceConversionIsOk(response: EnqueueVoiceConversionResponse): response is EnqueueVoiceConversionSuccess {
  return ('inference_job_token' in response);
}

export function EnqueueVoiceConversionIsError(response: EnqueueVoiceConversionResponse): response is EnqueueVoiceConversionError {
  return !('inference_job_token' in response);
}

export async function EnqueueVoiceConversion(request: EnqueueVoiceConversionRequest) : Promise<EnqueueVoiceConversionResponse> 
{
  const endpoint = new ApiConfig().enqueueVoiceConversion();
  
  return await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
    },
    credentials: 'include',
    body: JSON.stringify(request),
  })
  .then(res =>  res.json().then(data => ({ status: <number>res.status, body: <EndpointResponse>data })))
  .then((fullResponse) => {
    let maybeError = maybeMapError(fullResponse);
    if (maybeError !== undefined) {
      return { error: maybeError };
    }
    if (!fullResponse.body || !fullResponse.body.success) {
      return { error: EnqueueVoiceConversionErrorType.UnknownError };
    }

    if (!('inference_job_token' in fullResponse.body)) {
      return { error: EnqueueVoiceConversionErrorType.UnknownError };
    } else {
      return <EnqueueVoiceConversionSuccess> {
        inference_job_token: fullResponse.body.inference_job_token,
      };
    }
  }) 
  .catch(e => {
    let maybeError = maybeMapError(e);
    if (maybeError !== undefined) {
      return { error: maybeError };
    }
    return { error: EnqueueVoiceConversionErrorType.UnknownError };
  });
}

interface StatusLike {
  status: number,
}

function maybeMapError(statuslike: StatusLike) : EnqueueVoiceConversionErrorType | undefined {
  switch (statuslike.status) {
    case 400:
      return EnqueueVoiceConversionErrorType.BadRequest;
    case 404:
      return EnqueueVoiceConversionErrorType.NotFound;
    case 429:
      return EnqueueVoiceConversionErrorType.TooManyRequests;
    case 500:
      return EnqueueVoiceConversionErrorType.ServerError;
  }
}

interface EndpointSuccessResponse {
  success: boolean,
  inference_job_token: string,
}

interface EndpointErrorResponse {
  success: boolean,
}

type EndpointResponse = EndpointSuccessResponse | EndpointErrorResponse;
