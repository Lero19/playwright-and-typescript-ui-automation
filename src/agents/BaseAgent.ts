export interface AgentResult<T> { status: 'success'|'no-action'|'failed'; data?: T; explanation: string; }
export abstract class BaseAgent<I,O> { abstract readonly name: string; abstract run(input:I): Promise<AgentResult<O>>; }
