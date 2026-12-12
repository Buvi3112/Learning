export interface Employee{
    id : number;
    name : string;
    age : number;
    department : string;
    experience : number;
    basicSalary : number;
}

export interface CreateEmployee{
    name : string;
    age : number;
    department : string;
    experience : number;
    basicSalary : number;
}