import {
  ArgTypes,
  Description,
  Heading,
  Markdown,
  Stories,
  Subheading,
  Title,
  useOf,
} from '@storybook/addon-docs/blocks';
import { type ComponentType, Fragment } from 'react';

/**
 * Every component page has the same shape: description, 사용 예제, 접근성, 인터페이스.
 * A story file supplies the last two through `parameters`:
 * - `accessibility`: Markdown for the 접근성 section.
 * - `interfaces`: `{ 'ModalContentProps': Modal.Content }` when the page documents more than one component.
 */
export function DocsPage() {
  const { preparedMeta } = useOf('meta', ['meta']);
  const accessibility = preparedMeta.parameters.accessibility as string | undefined;
  const interfaces = preparedMeta.parameters.interfaces as Record<string, ComponentType> | undefined;
  const hasComponent = preparedMeta.component != null;

  return (
    <>
      <Title />
      <Description />
      <Stories title={hasComponent ? '사용 예제' : '토큰'} includePrimary />
      {accessibility && (
        <>
          <Heading>접근성</Heading>
          <Markdown>{accessibility}</Markdown>
        </>
      )}
      {hasComponent && (
        <>
          <Heading>인터페이스</Heading>
          {interfaces ? (
            Object.entries(interfaces).map(([name, component]) => (
              <Fragment key={name}>
                <Subheading>{name}</Subheading>
                <ArgTypes of={component} />
              </Fragment>
            ))
          ) : (
            <ArgTypes />
          )}
        </>
      )}
    </>
  );
}
