export interface ExecutionMetadata { runId: string; workerId: string; environment: string; }
export class ExecutionEngine {
  static metadata(): ExecutionMetadata {
    return {
      runId: process.env.BUILD_TAG ?? `local-${Date.now()}`,
      workerId: process.env.SHARD_INDEX ?? 'local',
      environment: process.env.TEST_ENV ?? 'demo'
    };
  }
}
