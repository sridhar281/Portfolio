import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  id: string;
  category: string;
  title: string;
  description: string;
  tags: string[];
  link?: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.scss'
})
export class Projects {
  projects: Project[] = [
    {
      id: '01',
      category: 'Booking Platform',
      title: 'BusHive',
      description: 'A Django ticket booking experience with seat selection and a Streamlit chatbot that guides every reservation.',
      tags: ['Django', 'Streamlit', 'Python']
    },
    {
      id: '02',
      category: 'Data Toolkit',
      title: 'EPFO + Weather',
      description: 'A real-time weather UI, college API integration and Telegram bot for provident fund eligibility calculations.',
      tags: ['Python', 'APIs', 'Telegram']
    },
     {
      id: '03',
      category: 'Performace Analyzer',
      title: 'Employee Performance Review System',
      description: 'A Full stack application which is used analyse employee as well as manager performance in an organization',
      tags: ['Express.JS', 'Angular', 'MongoDB','Node JS']
    },
    {
      id: '04',
      category: 'Real-time Product',
      title: 'Chat Application',
      description: 'A protected MERN messaging system built for fast, intuitive conversations over WebSockets and Socket.IO.',
      tags: ['MERN', 'Socket.IO', 'Auth']
    },
     {
      id: '05',
      category: 'IPL Performance Analysis',
      title: 'Ipl_stats',
      description: 'Gathered ipl 2023 datalist and created beautiful insights using the player, team stats',
      tags: ['Power-BI', 'Excel', 'Python']
    },
  ];
}
