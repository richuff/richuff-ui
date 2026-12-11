<script lang="ts">
import type { TableColumnItem, TableRowData, TableSortState } from '../../types/index.js';

export interface RuiTableProps {
  columns?: readonly TableColumnItem[];
  data?: readonly TableRowData[];
  striped?: boolean;
  emptyText?: string;
  defaultSort?: TableSortState | null;
  sortState?: TableSortState | null;
}
</script>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { cn } from '../../core/dom.js';
import { cycleSortState, isColumnSortable, sortTableRows } from '../../core/tableSort.js';

const props = withDefaults(defineProps<RuiTableProps>(), {
  columns: () => [],
  data: () => [],
  striped: false,
  emptyText: '暂无数据',
  defaultSort: null,
  sortState: undefined,
});

const emit = defineEmits<{
  (e: 'update:sortState', next: TableSortState): void;
  (e: 'sort-change', next: TableSortState): void;
}>();

const innerSort = ref<TableSortState>(props.defaultSort ?? { key: '', dir: '' });
const activeSort = computed<TableSortState>(() =>
  props.sortState !== undefined ? (props.sortState ?? { key: '', dir: '' }) : innerSort.value,
);
const sortedData = computed(() => sortTableRows(props.data, props.columns, activeSort.value));

function handleSort(key: string) {
  const next = cycleSortState(activeSort.value, key);
  emit('update:sortState', next);
  emit('sort-change', next);
  if (props.sortState === undefined) innerSort.value = next;
}
</script>

<template>
  <div class="rui-table-wrap">
    <table :class="cn('rui-table', striped ? 'rui-table--striped' : '')">
      <thead>
        <tr>
          <th
            v-for="col in columns"
            :key="col.key"
            :class="cn(
              col.align === 'right' ? 'is-num' : '',
              col.align === 'center' ? 'is-center' : '',
              isColumnSortable(col) ? 'is-sortable' : '',
              isColumnSortable(col) && activeSort.key === col.key && activeSort.dir ? 'is-sorted' : '',
            ) || undefined"
            :style="{ width: col.width, textAlign: col.align ?? 'left' }"
            :aria-sort="isColumnSortable(col) && activeSort.key === col.key && activeSort.dir ? (activeSort.dir === 'asc' ? 'ascending' : 'descending') : undefined"
          >
            <button
              v-if="isColumnSortable(col)"
              type="button"
              class="th-btn"
              :title="activeSort.key !== col.key || !activeSort.dir ? '点击按此列升序' : activeSort.dir === 'asc' ? '点击改为降序' : '点击恢复默认顺序'"
              @click="handleSort(col.key)"
            >
              <span class="th-label">{{ col.title }}</span>
              <i :class="cn('th-sort', activeSort.key === col.key && activeSort.dir ? `is-${activeSort.dir}` : '')" aria-hidden="true">
                <svg viewBox="0 0 10 14" width="7" height="10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                  <path class="th-sort__up" d="M2 5.5 5 2.5l3 3" />
                  <path class="th-sort__down" d="M2 8.5 5 11.5l3-3" />
                </svg>
              </i>
            </button>
            <span v-else class="th-label">{{ col.title }}</span>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="sortedData.length === 0">
          <td :colspan="Math.max(1, columns.length)" class="rui-table__empty">{{ emptyText }}</td>
        </tr>
        <tr v-for="(row, rIdx) in sortedData" v-else :key="rIdx">
          <td v-for="col in columns" :key="col.key" :style="{ textAlign: col.align ?? 'left' }">
            {{ row[col.key] == null ? '—' : String(row[col.key]) }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
