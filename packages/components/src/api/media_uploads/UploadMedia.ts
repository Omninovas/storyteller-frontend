import { ApiConfig } from "../ApiConfig";
import axios from "axios";

export interface UploadMediaRequest {
  idempotency_token: string,
  file: File,
}

export interface UploadMediaSuccessResponse {
  success: boolean,
  upload_token: string,
}

export interface UploadMediaErrorResponse {
  success: boolean,
}

type UploadMediaResponse = UploadMediaSuccessResponse | UploadMediaErrorResponse;

export function UploadMediaIsOk(response: UploadMediaResponse): response is UploadMediaSuccessResponse {
  return response?.success === true;
}

export function UploadMediaIsError(response: UploadMediaResponse): response is UploadMediaErrorResponse {
  return response?.success === false;
}

export async function UploadMedia(request: UploadMediaRequest) : Promise<UploadMediaResponse> {
  // NB: One of the few form multipart endpoints.
  let formData = new FormData();
  formData.append("file", request.file!);
  formData.append("uuid_idempotency_token", request.idempotency_token);

  const endpointUrl = new ApiConfig().uploadMedia();

  // NB: Using 'axios' because 'fetch' was having problems with form-multipart
  // and then interpreting the resultant JSON. Maybe I didn't try hard enough?
  return await axios
    .post(endpointUrl, formData, { withCredentials: true })
    .then((res) => res.data)
    .then(res => {
      if (res && 'success' in res) {
        return res;
      } else {
        return { success : false };
      }
    })
    .catch(e => {
      return { success : false };
    });
}
