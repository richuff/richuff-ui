<script lang="ts">
import type { TableColumnItem, TableRowData } from '../../types/index.js';

export interface RuiTableProps {
  columns?: readonly TableColumnItem[];
  data?: readonly TableRowData[];
  striped?: boolean;
  emptyText?: string;
}
</script>

<script setup lang="ts">
import { cn } from '../../core/dom.js';

withDefaults(defineProps<RuiTableProps>(), {
  columns: () => [],
  data: () => [],
  striped: false,
  emptyText: '暂无数据',
});
</script>

<template>
  <div class="rui-table-wrap">
    <table :class="cn('rui-table', striped ? 'rui-table--striped' : '')">
      <thead>
        <tr>
          <th
            v-for="col in columns"
            :key="col.key"
            :style="{ width: col.width, textAlign: col.align ?? 'left' }"
          >
            {{ col.title }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="data.length === 0">
          <td :colspan="Math.max(1, columns.length)" class="rui-table__empty">{{ emptyText }}</td>
        </tr>
        <tr v-for="(row, rIdx) in data" v-else :key="rIdx">
          <td v-for="col in columns" :key="col.key" :style="{ textAlign: col.align ?? 'left' }">
            {{ row[col.key] == null ? '—' : String(row[col.key]) }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
