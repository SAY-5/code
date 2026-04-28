import { isTerminalStatus } from "@shared/types";
import { useSessionForTask } from "./useSession";

/**
 * Whether the agent is ready to accept a user message.
 *
 * Both local and cloud sessions flip `session.status` to `"connected"` once
 * the agent reports `_posthog/run_started` (cloud) or `agent.reconnect`
 * resolves (local). Terminal cloud runs are also ready because sending
 * resumes them in a fresh sandbox.
 */
export function useAgentReady(taskId: string | undefined): boolean {
  const session = useSessionForTask(taskId);
  if (!session) return false;
  if (isTerminalStatus(session.cloudStatus)) return true;
  return session.status === "connected";
}
