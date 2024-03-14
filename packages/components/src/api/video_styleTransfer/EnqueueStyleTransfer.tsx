import MakeRequest from "../MakeRequest";
import { JsonModifications } from "./EnqueueVideoStyleTransferRequest"
import { UserDetailsLight } from "../_common/UserDetailsLight";

export interface EnqueueStyleTransferRequest {
  uuid_idempotency_token: string,
  maybe_sd_model: string,
  maybe_workflow_config: string,
  maybe_input_file: string,
  maybe_output_path: string,
  creator_set_visibility: string,
  maybe_json_modifications: JsonModifications
}

export interface EnqueueStyleTransferResponse {
  success: boolean;
  inference_job_token?: string,
}

export const EnqueueStyleTransfer = MakeRequest<string,EnqueueStyleTransferRequest,EnqueueStyleTransferResponse,{}>({
  method: "GET",
  routingFunction: () => `v1/workflow/comfy/create`,
});
