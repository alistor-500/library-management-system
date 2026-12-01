export declare enum AuthRole {
    PATRON = "PATRON",
    LIBRARIAN = "LIBRARIAN"
}
export declare class RegisterDto {
    email: string;
    name: string;
    password: string;
    role?: AuthRole;
}
