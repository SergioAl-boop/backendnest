import { Column, Entity, PrimaryGeneratedColumn} from 'typeorm';

@Entity()
export class Categories {
   @PrimaryGeneratedColumn()
    id!: number;
    @Column()
    name!: string;
    @Column()
    description!: string; 
    @Column({ default: true })
    available!: boolean;


}

