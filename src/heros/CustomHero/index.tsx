'use client'
import { useHeaderTheme } from '@/providers/HeaderTheme'
import React, { useEffect } from 'react'

import type { Page } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'

export const CustomHero: React.FC<Page['hero']> = ({ links, media, customTitle, customDescription, customTrustBadge }) => {
  const { setHeaderTheme } = useHeaderTheme()

  useEffect(() => {
    setHeaderTheme('dark')
  })

  return (
    <div
      className="relative -mt-[10.4rem] flex items-end text-white min-h-screen"
      data-theme="dark"
    >
      <div className="container mb-32 z-10 relative">
        <div className="max-w-4xl">
          <div className="flex flex-col gap-10">
            {/* Title and Description */}
            <div className="flex flex-col gap-2">
              {customTitle && (
                <h1 className="text-5xl md:text-6xl font-medium leading-tight tracking-tight">
                  {customTitle}
                </h1>
              )}
              {customDescription && (
                <div className="flex gap-2 items-start max-w-2xl">
                  <div className="h-px w-1 bg-white mt-3 rotate-90 flex-shrink-0" />
                  <p className="text-xl leading-relaxed">{customDescription}</p>
                </div>
              )}
            </div>

            {/* Buttons and Trust Badge */}
            <div className="flex flex-col gap-1.5">
              {/* Buttons */}
              {Array.isArray(links) && links.length > 0 && (
                <div className="flex flex-wrap gap-6">
                  {links.map(({ link }, i) => {
                    if (i === 0) {
                      // Primary button (red gradient)
                      return (
                        <div
                          key={i}
                          className="bg-gradient-to-r from-[#ae110c] to-[#e10000] rounded-md px-4 py-1.5 flex items-center gap-2 hover:opacity-90 transition-opacity"
                        >
                          <CMSLink
                            {...link}
                            className="text-white font-normal text-base tracking-tight uppercase flex items-center gap-2"
                          >
                            {link?.label}
                            <svg
                              className="w-7 h-7"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M7 17L17 7M17 7H7M17 7v10"
                              />
                            </svg>
                          </CMSLink>
                        </div>
                      )
                    } else {
                      // Secondary button (white border)
                      return (
                        <div
                          key={i}
                          className="border border-white rounded-md px-4 py-1.5 flex items-center gap-2 hover:bg-white/10 transition-colors"
                        >
                          <CMSLink
                            {...link}
                            className="text-white font-normal text-base tracking-tight uppercase flex items-center gap-2"
                          >
                            {link?.label}
                            <svg
                              className="w-7 h-7"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M7 17L17 7M17 7H7M17 7v10"
                              />
                            </svg>
                          </CMSLink>
                        </div>
                      )
                    }
                  })}
                </div>
              )}

              {/* Trust Badge */}
              {customTrustBadge && (
                <div className="flex items-start">
                  <p className="text-xs leading-5 text-white font-normal">{customTrustBadge}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Background Image */}
      <div className="absolute inset-0 select-none">
        {media && typeof media === 'object' ? (
          <Media fill imgClassName="-z-10 object-cover" priority resource={media} />
        ) : (
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-gray-900 to-gray-700" />
        )}
      </div>
    </div>
  )
}
