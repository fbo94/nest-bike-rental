export class CreateBikeCommand {
  constructor(
    public readonly code: string,
    public readonly brand: string,
    public readonly model: string,
    public readonly type: string,
    public readonly stationId?: string,
  ) {}
}