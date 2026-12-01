'use client';

import React from 'react';
import { IconGitHub, IconExternal } from './Icons';
import { portfolioData } from '../data/portfolioData';

export default function FeaturedProjects() {
  const { featuredProjects } = portfolioData;

  return (
    <section id="projects" className="py-24 max-w-[1000px] mx-auto px-6 sm:px-12 lg:px-0">
      <h2 className="numbered-heading">
        <span className="number">03.</span> Some Things I&apos;ve Built
      </h2>

      <div className="space-y-20 md:space-y-28">
        {featuredProjects.map((project, idx) => {
          const isEven = idx % 2 === 0;

          return (
            <div
              key={project.title}
              className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-8"
            >
              {/* Project Image */}
              <div
                className={`relative aspect-video w-full rounded-lg overflow-hidden shadow-2xl border border-lightNavy/80 bg-darkNavy group ${
                  isEven ? 'lg:col-span-7 lg:order-1' : 'lg:col-span-7 lg:order-2'
                }`}
              >
                <a
                  href={project.external || project.github}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="block w-full h-full"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-navy/15 transition-opacity duration-300 group-hover:opacity-0 pointer-events-none" />
                </a>
              </div>

              {/* Project Content */}
              <div
                className={`p-6 sm:p-7 lg:p-0 rounded-lg bg-lightNavy/85 lg:bg-transparent border border-lightNavy/60 lg:border-0 ${
                  isEven
                    ? 'lg:col-span-5 lg:order-2 lg:text-right'
                    : 'lg:col-span-5 lg:order-1 lg:text-left'
                }`}
              >
                <p className="font-mono text-green text-xs tracking-wider mb-2">
                  {project.label}
                </p>

                <h3 className="text-2xl sm:text-3xl font-bold text-lightestSlate hover:text-green transition-colors mb-4">
                  <a
                    href={project.external || project.github}
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                  >
                    {project.title}
                  </a>
                </h3>

                <div className="lg:bg-lightNavy lg:p-6 lg:rounded-lg lg:shadow-xl lg:border lg:border-lightNavy/80 text-lightSlate text-sm sm:text-base leading-relaxed mb-5">
                  <p>{project.description}</p>
                </div>

                <ul
                  className={`flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-xs text-slate mb-6 ${
                    isEven ? 'lg:justify-end' : 'lg:justify-start'
                  }`}
                >
                  {project.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>

                <div
                  className={`flex items-center space-x-4 text-lightestSlate ${
                    isEven ? 'lg:justify-end' : 'lg:justify-start'
                  }`}
                >
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="nofollow noopener noreferrer"
                      aria-label="GitHub Repository"
                      className="hover:text-green transition-colors"
                    >
                      <IconGitHub className="w-5 h-5" />
                    </a>
                  )}
                  {project.external && (
                    <a
                      href={project.external}
                      target="_blank"
                      rel="nofollow noopener noreferrer"
                      aria-label="External Link"
                      className="hover:text-green transition-colors"
                    >
                      <IconExternal className="w-5 h-5" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
