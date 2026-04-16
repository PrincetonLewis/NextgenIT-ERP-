declare module 'bcryptjs' {
  export interface CompareOptions {
    /**
     * Determine whether to compare plaintext in constant time.
     */
    readonly round?: number
  }

  export function compare(data: string, encrypted: string): Promise<boolean>
  export function compareSync(data: string, encrypted: string): boolean
  export function hash(data: string, saltOrRounds: string | number): Promise<string>
  export function hashSync(data: string, saltOrRounds: string | number): string
  export function genSalt(rounds?: number): Promise<string>
  export function genSaltSync(rounds?: number): string
  export default {
    compare,
    compareSync,
    hash,
    hashSync,
    genSalt,
    genSaltSync
  }
}
