import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("exchange_request")
export class ExchangeRequest {
    @PrimaryGeneratedColumn()
    id_request!: number;

    @Column({ type: "integer" })
    requester_id!: number;

    @Column({ type: "integer" })
    receiver_id!: number;

    @Column({ type: "integer" })
    skill_id!: number;

    @Column({ type: "character varying", length: 20, default: "pending" })
    status_request!: string;

    @Column({ type: "integer", default: 1 })
    active_request!: number;

    @CreateDateColumn()
    created_at!: Date;
}
