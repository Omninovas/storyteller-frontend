import { useSessionPoll } from "hooks";

interface Props {
  value?: any;
}

export default function SessionPoller({ value }: Props) {
  useSessionPoll();
  return null;
};