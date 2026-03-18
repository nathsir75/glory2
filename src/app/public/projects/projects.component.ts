import { Component, OnInit, OnDestroy, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { Project, ProjectCategory } from '../../core/models';
import { ProjectsDataService } from '../../core/services';
import { SeoService } from '../../core/seo/seo.service';

type FilterTab = 'All' | ProjectCategory;

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [RouterLink],
  template: `
    <!-- Page Header -->
    <section class="page-header">
      <div class="max-w-3xl mx-auto">
        <p class="section-eyebrow text-glory-gold">Our Work</p>
        <h1 class="text-4xl font-bold mt-1">Projects</h1>
        <p class="text-white/60 mt-4 text-sm leading-relaxed">
          A snapshot of our delivered and ongoing engagements across IT training,
          consulting, and EV infrastructure.
        </p>
      </div>
    </section>

    <!-- Filter Tabs -->
    <section class="bg-white border-b border-gray-200 px-6 py-4 sticky top-16 z-40">
      <div class="max-w-5xl mx-auto flex gap-3 flex-wrap">
        @for (tab of tabs; track tab) {
          <button
            (click)="setFilter(tab)"
            class="px-4 py-1.5 rounded-full text-sm font-medium border transition-colors"
            [class]="activeFilter() === tab
              ? 'bg-[#1e3a5f] text-white border-[#1e3a5f]'
              : 'bg-white text-gray-600 border-gray-300 hover:border-[#1e3a5f]'">
            {{ tab }}
          </button>
        }
      </div>
    </section>

    <!-- Loading -->
    @if (loading) {
      <div class="py-24 text-center text-gray-400 text-sm">Loading projects...</div>
    } @else {

      <!-- Project Cards -->
      <section class="py-16 px-6 bg-glory-light">
        <div class="max-w-5xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          @for (project of filteredProjects(); track project.id) {
            <div class="card-hover overflow-hidden flex flex-col">
              <div class="bg-glory-blue px-5 py-3.5 flex items-center justify-between shrink-0">
                <div class="flex items-center gap-2">
                  <span class="text-xl">{{ project.icon }}</span>
                  <span class="text-glory-gold text-[10px] font-semibold uppercase tracking-wider">{{ project.category }}</span>
                </div>
                <span class="badge" [class]="statusClass(project.status)">{{ project.status }}</span>
              </div>
              <div class="p-5 flex flex-col flex-1">
                <h3 class="text-glory-blue font-semibold text-sm mb-1">{{ project.title }}</h3>
                <p class="text-gray-400 text-xs mb-3 flex items-center gap-1">
                  <span class="text-[10px]">📍</span> {{ project.location }}
                </p>
                <p class="text-gray-500 text-xs leading-relaxed flex-1">{{ project.desc }}</p>
              </div>
            </div>
          }
        </div>

        @if (filteredProjects().length === 0) {
          <div class="max-w-5xl mx-auto text-center py-16 text-gray-400 text-sm">
            No projects found for this category.
          </div>
        }
      </section>

    }

    <!-- CTA -->
    <section class="bg-glory-blue py-20 px-6 text-center text-white">
      <h2 class="text-3xl font-bold mb-4">Have a Project in Mind?</h2>
      <p class="text-white/60 text-sm mb-8 max-w-xl mx-auto">
        Whether it's an IT training rollout or an EV charging installation — let's discuss your requirements.
      </p>
      <a routerLink="/contact" class="btn-gold">Start a Conversation</a>
    </section>
  `
})
export class ProjectsComponent implements OnInit, OnDestroy {

  private projectData = inject(ProjectsDataService);
  private seo         = inject(SeoService);
  private sub = new Subscription();

  tabs: FilterTab[] = ['All', 'EV Infrastructure', 'IT Training', 'Consulting'];
  activeFilter = signal<FilterTab>('All');

  loading = true;
  private allProjects: Project[] = [];
  filteredProjects = signal<Project[]>([]);

  ngOnInit(): void {
    this.seo.set({
      title:       'Projects',
      description: 'View Glory Enterprises project portfolio: EV charging station installations, corporate IT training programs, and digital transformation consulting engagements across India.',
      keywords:    'EV charging projects India, IT training projects Pune, consulting projects Maharashtra',
      canonicalUrl: 'https://gloryent.in/projects'
    });
    console.log('[GLORY-SERVICE] ProjectsComponent initialised — fetching project data.');

    this.sub.add(
      this.projectData.getAll().subscribe({
        next: (projects) => {
          this.allProjects = projects;
          this.filteredProjects.set(projects);
          this.loading = false;
          console.log(`[GLORY-SERVICE] ProjectsComponent — ${projects.length} projects loaded.`);
        },
        error: (err) => {
          console.error('[GLORY-SERVICE] ProjectsComponent — fetch error:', err);
          this.loading = false;
        }
      })
    );
  }

  setFilter(tab: FilterTab): void {
    this.activeFilter.set(tab);
    const result = tab === 'All'
      ? this.allProjects
      : this.allProjects.filter(p => p.category === tab);
    this.filteredProjects.set(result);
    console.log(`[GLORY-SERVICE] Projects filtered by "${tab}" — ${result.length} results.`);
  }

  statusClass(status: string): string {
    const map: Record<string, string> = {
      'Completed': 'bg-green-400/20 text-green-300',
      'Ongoing':   'bg-blue-400/20 text-blue-300',
      'Upcoming':  'bg-yellow-400/20 text-yellow-300'
    };
    return map[status] ?? 'bg-gray-400/20 text-gray-300';
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
    console.log('[GLORY-SERVICE] ProjectsComponent destroyed — subscriptions cleaned up.');
  }
}
