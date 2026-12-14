interface CrystoolsComponentProps {
  name: string;
  label?: string;
}
const crystoolsUrl = (page: string, hash: string, label?: string) => (
  <a
    target="_blank"
    href={`https://crystools.smug.cat/${page}.html#${encodeURI(hash)}`}
  >
    {label || hash}
  </a>
);

export const HeroicSkill = (props: CrystoolsComponentProps) =>
  crystoolsUrl('heroics', props.name, props.label);

export const ClassSkill = (props: CrystoolsComponentProps) =>
  crystoolsUrl('classes', props.name, props.label);

export const Spell = (props: CrystoolsComponentProps) =>
  crystoolsUrl('spells', props.name, props.label);

export const Rule = (props: CrystoolsComponentProps) =>
  crystoolsUrl('abilities', props.name, props.label);
