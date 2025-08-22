import { ObjectId } from 'mongodb';
import { Column, CreateDateColumn, Entity, ObjectIdColumn } from 'typeorm';

@Entity()
export class Event {
  @ObjectIdColumn()
  id: ObjectId;

  @Column()
  name: string;

  @CreateDateColumn()
  recordedAt: Date;

  @Column()
  projectId: string;

  @Column({ type: 'jsonb' })
  properties: object;
}
