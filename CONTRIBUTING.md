# Contributing

## When to add something to this package

Build screens from the existing components first. When a project produces something other projects would also use, open a pull request here, get it released, and then use it from the package instead of keeping a private copy. Private copies drift apart, and a fix has to be made once per project.

Not everything belongs here. Whatever is in the package affects every project on each upgrade, and a public prop is hard to change later.

Add a component when all four are true:

| Criterion                           | How to check                                                                                                                                                          |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| It is needed in more than one place | Two projects use it, or three different screens of one project use it and another project clearly will                                                                |
| It has no business vocabulary       | Its name and props can be described without words like order, member or payment                                                                                       |
| Composition is not enough           | It cannot be made from existing components plus layout CSS. It contains behaviour that is easy to get wrong each time: keyboard, focus, screen reader support, motion |
| Its shape has settled               | It has been used on a real screen, and its props can be described in about five                                                                                       |

Keep in the project:

- Page shells: sidebars, page headers, two-column settings layouts. Copy them from `apps/admin` and adapt.
- Compositions that know the business, such as an order status label. The rule belongs to the project.
- Thin wrappers, such as a `Card` with a heading. They take a few lines to rebuild and only add props here.
- Anything used on one screen, or still changing shape.

When an existing component lacks one option (a size, a variant, a missing state), send a pull request for that component instead of overriding its internals in the project. The same goes for a missing token. An option only one project would use stays in that project.

## A pull request for a component contains

- The component and its styles. Every value is a token; check light and dark.
- Keyboard and screen reader support, with tests for behaviour.
- A story in `apps/docs/stories/components`: a basic example, one per option, and the accessibility notes.
- One line in the "Which component" table of `packages/ui/AGENTS.md` and in `apps/docs/stories/guides/Choosing.mdx`.
- A changeset (`npm run changeset`): `minor` for a new component or option; describe any change to existing behaviour.

If you are unsure, open an issue describing the use first. A screenshot of the screen that needs it helps.

## Working in the repository

```sh
npm install
npm run docs        # Storybook
npm run admin       # the samples: admin, mobile, inbox, apply
npm test
npm run typecheck
npm run lint
```

Token sources are in `packages/ui/src/tokens`. After changing them run `npm run tokens`.
