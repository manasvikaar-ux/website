import { z } from 'zod';
import {
  aboutTeamMemberSchema,
  aboutTeamSectionSchema,
} from '@/features/about/schemas/team.schema';

export const aboutTeam = z.array(aboutTeamMemberSchema).parse([
  {
    bio: 'Turning emotions into conversations, and conversations into care.',
    imgAlt: 'Moitree Sarkar',
    imgSrc: '/about/team/moitree.webp',
    name: 'Moitree Sarkar',
    role: 'Founder',
    roleClassName: 'text-primary',
    shadowColor: 'bg-yellow-200',
  },
  {
    bio: 'Turning mental health care into smoother, simpler digital experiences.',
    imgAlt: 'Anksuh Hazra',
    imgSrc: '/about/team/ankush.webp',
    name: 'Anksuh Hazra',
    role: 'Technical Head',
    roleClassName: 'text-blue-500',
    shadowColor: 'bg-blue-200',
  },
]);

export const aboutTeamSection = aboutTeamSectionSchema.parse({
  title: 'Meet the Minds Behind Manasvikaar',
});
