import { Type } from './type'

interface Init
{
	autoIncrement?: boolean
	canBeNull?:     boolean
	default?:       any
	formerNames?:   string[]
}

export class Column implements Init
{
	autoIncrement: boolean = false
	canBeNull:     boolean = false
	default?:      any
	formerNames:   string[] = []
	name:          string
	type:          Type

	constructor(name: string, type: Type, init?: Init)
	{
		this.name = name
		this.type = type
		if (init) {
			Object.assign(this, init)
		}
		this.cleanupDefault()
	}

	get charset()
	{
		const collate = this.type.collate
		return collate ? collate.slice(0, collate.indexOf('_')) : undefined
	}

	cleanupDefault()
	{
		if ((this.default === undefined) || (this.default === null)) {
			if ((this.default === null) && !this.canBeNull) {
				this.default = undefined
			}
			return
		}
		switch (this.type.name) {
			case 'date':
			case 'datetime':
				if ((typeof this.default === 'string') && /^0000-00-00(?: 00:00:00(?:\.0+)?)?$/.test(this.default)) return
				if (!(this.default instanceof Date)) {
					this.default = new Date(this.default)
				}
				return
			case 'float':
			case 'integer':
			case 'timestamp':
			case 'year':
				if (typeof this.default !== 'number') {
					this.default = +this.default
				}
				return
			case 'string':
				if (typeof this.default !== 'string') {
					this.default = '' + this.default
				}
				return
		}
	}

}
