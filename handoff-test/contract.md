# Pet contract

## Resource

`Pet`

## Fields

| Field    | Type                      |
| -------- | ------------------------- |
| `id`     | string                    |
| `name`   | string                    |
| `status` | `"available" \| "adopted"` (`PetStatus`) |

## View states

Exactly: `loading`, `empty`, `error`, `success` (`ViewState`).

## Naming rule

- File names: kebab-case.
- Type names: PascalCase (`Pet`, `PetStatus`, `ViewState`).
- Fields and functions: camelCase.
- Consumers import types only from `./shared-types`.
