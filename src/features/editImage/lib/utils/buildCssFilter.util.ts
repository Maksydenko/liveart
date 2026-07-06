import { type FilterId, filters, FilterValue } from '../../model'

/**
 * Builds a CSS `filter` value from slider and checkbox filter state.
 *
 * @param filterValues - Current filter percentages keyed by filter id.
 * @returns Space-separated CSS filter functions for preview and export.
 */
export const buildCssFilter = (
  filterValues: Record<FilterId, number>
): string =>
  filters
    .map(filter => {
      const value =
        filter.value === FilterValue.Checkbox
          ? filterValues[filter.id]
            ? 100
            : 0
          : filterValues[filter.id]

      return `${filter.id}(${value}%)`
    })
    .join(' ')
