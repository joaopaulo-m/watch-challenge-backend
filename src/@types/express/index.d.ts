// eslint-disable-next-line @typescript-eslint/no-unused-vars
 import * as express from 'express'

declare global {
  namespace Express {
    interface User {
      account_id: string;
    }

    interface Request {
      user: User;
    }
  }
}
