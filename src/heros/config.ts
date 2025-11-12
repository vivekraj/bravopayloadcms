import type { Field } from 'payload'

import {
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { linkGroup } from '@/fields/linkGroup'

export const hero: Field = {
  name: 'hero',
  type: 'group',
  fields: [
    {
      name: 'type',
      type: 'select',
      defaultValue: 'lowImpact',
      label: 'Type',
      options: [
        {
          label: 'None',
          value: 'none',
        },
        {
          label: 'High Impact',
          value: 'highImpact',
        },
        {
          label: 'Medium Impact',
          value: 'mediumImpact',
        },
        {
          label: 'Low Impact',
          value: 'lowImpact',
        },
        {
          label: 'Custom Hero',
          value: 'custom',
        },
      ],
      required: true,
    },
    {
      name: 'customTitle',
      type: 'text',
      label: 'Hero Title',
      admin: {
        condition: (_, { type } = {}) => type === 'custom',
      },
    },
    {
      name: 'customDescription',
      type: 'textarea',
      label: 'Hero Description',
      admin: {
        condition: (_, { type } = {}) => type === 'custom',
      },
    },
    {
      name: 'customTrustBadge',
      type: 'text',
      label: 'Trust Badge Text',
      admin: {
        condition: (_, { type } = {}) => type === 'custom',
      },
    },
    {
      name: 'richText',
      type: 'richText',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [
            ...rootFeatures,
            HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
            FixedToolbarFeature(),
            InlineToolbarFeature(),
          ]
        },
      }),
      label: false,
      admin: {
        condition: (_, { type } = {}) => type !== 'custom',
      },
    },
    linkGroup({
      overrides: {
        maxRows: 2,
      },
    }),
    {
      name: 'media',
      type: 'upload',
      admin: {
        condition: (_, { type } = {}) => ['highImpact', 'mediumImpact', 'custom'].includes(type),
      },
      relationTo: 'media',
      required: true,
    },
  ],
  label: false,
}
