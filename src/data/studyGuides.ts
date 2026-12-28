import { EDITAL_ITEM_MAP } from './edital';
import { GUIDES_AXIS_1 } from './guides/axis1';
import { GUIDES_AXIS_2 } from './guides/axis2';
import { GUIDES_AXIS_3 } from './guides/axis3';
import { GUIDES_AXIS_4 } from './guides/axis4';
import { GUIDES_AXIS_5 } from './guides/axis5';
import { GUIDES_AXIS_6 } from './guides/axis6';
import { GUIDES_AXIS_7 } from './guides/axis7';
import { GUIDES_AXIS_8 } from './guides/axis8';
import { GUIDES_AXIS_9 } from './guides/axis9';
import { GUIDES_AXIS_10 } from './guides/axis10';
import { GUIDES_AXIS_11 } from './guides/axis11';
import { GUIDES_AXIS_12 } from './guides/axis12';
import { GUIDES_AXIS_13 } from './guides/axis13';
import { StudyGuide } from '../types/edital';

// Para incluir um eixo: crie src/data/guides/axisN.ts e espalhe-o aqui.
export const ALL_STUDY_GUIDES: Readonly<Record<string, StudyGuide>> = Object.freeze({
  ...GUIDES_AXIS_1,
  ...GUIDES_AXIS_2,
  ...GUIDES_AXIS_3,
  ...GUIDES_AXIS_4,
  ...GUIDES_AXIS_5,
  ...GUIDES_AXIS_6,
  ...GUIDES_AXIS_7,
  ...GUIDES_AXIS_8,
  ...GUIDES_AXIS_9,
  ...GUIDES_AXIS_10,
  ...GUIDES_AXIS_11,
  ...GUIDES_AXIS_12,
  ...GUIDES_AXIS_13,
});

export function getStudyGuideForItem(itemId: string): StudyGuide {
  const curated = ALL_STUDY_GUIDES[itemId];
  if (curated) return curated;

  const item = EDITAL_ITEM_MAP[itemId];
  return {
    itemId,
    highYieldSummary: [
      item ? 'Caderno ainda não escrito.' : 'Item não localizado no edital.',
    ],
    examTraps: [],
    keyTerms: item?.keywords ?? [],
  };
}
