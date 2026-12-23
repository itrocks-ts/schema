import type { JsonIndex } from './json'

export type KeyType = 'key' | 'btree' | 'fulltext' | 'spatial' | 'unique'

export class IndexKey
{
	expression?: string
	json?:       JsonIndex

	constructor(
		public columnName: string,
		public length?:    number
	) {}

}
