/**
 * Defines the structure of a task.
 */
export interface Task {
  id: number;
  title: string;
  description: string;
  due: string;
  completed: boolean;
}

export type TaskFilter = 'all' | 'pending' | 'completed';