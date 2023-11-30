//Mock API File
import { UserDetailsLight } from "@storyteller/components/src/api/_common/UserDetailsLight";

export interface ModelWeight {
  token: string;
  model_type: string;
  public_bucket_path: string;
  maybe_creator_user: UserDetailsLight | null;
  creator_set_visibility: string;
  created_at: Date;
  updated_at: Date;
}
