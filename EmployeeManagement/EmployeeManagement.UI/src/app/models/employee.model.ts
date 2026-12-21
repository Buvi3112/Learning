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

export interface PaginationEmployee{
    employees:Employee[],
    totalRecordCount:number,
    currentPageNumber:number,
    pageSize:number,
    totalPages:number
}

export interface ServiceResult<T>{
    success: boolean;
    errorMessage: string | null;
    data: T;
    statusCode: number;
}