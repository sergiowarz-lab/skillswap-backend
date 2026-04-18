import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity("category")
export class Category {
    @PrimaryGeneratedColumn()
    id_category!: number;

    @Column({ type: "character varying", length: 100, unique: true })
    name_category!: string;

    @Column({ type: "character varying", length: 255 })
    description_category!: string;

    @Column({ type: "integer", default: 1 })
    status_category!: number;
}
