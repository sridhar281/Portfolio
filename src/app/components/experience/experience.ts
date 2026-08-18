import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  type: string;
  points: string[];
  tags: string[];
}

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.html',
  styleUrl: './experience.scss'
})
export class Experience {
  experiences: ExperienceItem[] = [
    {
      role: 'Infosys Winternship',
      company: 'Infosys (Mysore)',
      period: 'Dec 2025 – May 2026',
      type: 'Internship',
      points: [
        'Gained hands-on experience in MEAN stack development (MongoDB, Express.js, Angular, Node.js) by understanding full-stack architecture and building basic modules for web applications.',
        'Strengthened core programming and system knowledge by working with Java and DBMS, including database design, queries, and backend logic implementation.'
      ],
      tags: ['MongoDB', 'Express', 'Angular', 'Node.js', 'Java', 'DBMS']
    },
    {
      role: 'Python Developer Intern',
      company: 'Symbiosys Technologies',
      period: 'May 2024 – June 2024',
      type: 'Internship',
      points: [
        'Engineered Python automation scripts to streamline internal data processing workflows, resulting in a 50% reduction in manual effort.',
        'Utilized SQL and Pandas to analyze and transform large datasets, enhancing data processing speed and efficiency by 30%.'
      ],
      tags: ['Python', 'SQL', 'Pandas']
    }
  ];
}
