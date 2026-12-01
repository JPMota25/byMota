import type { Project } from './types'

/**
 * Projects shown on /labs. Adding an item here is enough to list it.
 * Example:
 * {
 *   id: 'access-control',
 *   name: 'Access Control Demo',
 *   description: { pt: '...', en: '...' },
 *   stack: ['.NET', 'React', 'RabbitMQ'],
 *   repoUrl: 'https://github.com/JPMota25/...',
 *   demoUrl: 'https://demo.example.com',
 *   embeddable: true,
 * }
 */
export const projects: Project[] = []
