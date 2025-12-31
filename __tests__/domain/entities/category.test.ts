import { describe, it, expect } from 'vitest'

import { Category } from '@/domain/entities/category'
import { ValidationError } from '@/shared/errors/domain-errors'

describe('Category', () => {
  it('should be able to create category with valid name', () => {
    const category = new Category({
      name: 'Marketing',
      color: '#000000'
    })

    expect(category.name).toBe('Marketing')
  })

  it('should throw if category name is invalid', () => {
    expect(() => {
      new Category({
        name: 'a',
        color: '#000000'
      })
    }).toThrow(new ValidationError('Name too short'))
  })

  it('should be able to create category with valid color', () => {
    const category = new Category({
      name: 'Marketing',
      color: '#000000'
    })

    expect(category.color).toBe('#000000')
  })

  it('should throw if category color is invalid', () => {
    expect(() => {
      new Category({
        name: 'Marketing',
        color: '000'
      })
    }).toThrow(new ValidationError('Invalid color'))
  })
})