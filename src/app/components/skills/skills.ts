import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrl: './skills.scss'
})
export class Skills {
  skillGroups = [
    {
      title: 'Languages',
      items: ['Python', 'Java', 'C', 'SQL', 'JavaScript']
    },
    {
      title: 'Web & Data',
      items: ['React', 'Django', 'MongoDB', 'Node.js', 'Express.js']
    },
    {
      title: 'Analytics',
      items: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Scikit-learn']
    },
    {
      title: 'Tools',
      items: ['Git', 'GitHub', 'Postman', 'REST APIs', 'OpenAI API']
    }
  ];
}
