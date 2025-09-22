// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Knext } from 'knext'

declare module 'knext/typees/tables' {
  export interface Tables {
    transactions: {
      id: string
      title: string
      amount: number
      session_id?: string
      created_at: Date
    }
  }
}
