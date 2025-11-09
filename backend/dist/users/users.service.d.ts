export declare class UsersService {
    private users;
    findAll(): {
        id: number;
        name: string;
        email: string;
    }[];
    findOne(id: number): {
        id: number;
        name: string;
        email: string;
    };
    create(createUserDto: any): any;
    update(id: number, updateUserDto: any): {
        id: number;
        name: string;
        email: string;
    };
    remove(id: number): {
        id: number;
        name: string;
        email: string;
    };
}
