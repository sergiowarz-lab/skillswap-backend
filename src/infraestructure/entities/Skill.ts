import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("skill")
export class Skill {
    @PrimaryGeneratedColumn()
    id_skill!: number;

    @Column({ type: "character varying", length: 150 })
    title_skill!: string;

    @Column({ type: "character varying", length: 500 })
    description_skill!: string;

    @Column({ type: "integer" })
    category_id!: number;

    @Column({ type: "boolean", default: true })
    availability_skill!: boolean;

    @Column({ type: "integer" })
    user_id!: number;

    @Column({ type: "integer", default: 1 })
    status_skill!: number;
}
