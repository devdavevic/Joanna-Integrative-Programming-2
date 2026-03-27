export interface IUserModel {
  username: string;
  password: string;
  email: string;
}

export class RegularUser implements IUserModel {
  constructor(
    public username: string,
    public password: string,
    public email: string
  ) {}
}