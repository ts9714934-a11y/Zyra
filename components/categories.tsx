import React from 'react';
import { JobCategory } from '../types';
import StethoscopeIcon from './icons/StethoscopeIcon';
import LaptopIcon from './icons/LaptopIcon';
import BookOpenIcon from './icons/BookOpenIcon';
import HammerIcon from './icons/HammerIcon';
import FoodIcon from './icons/FoodIcon';
import TagIcon from './icons/TagIcon';
import GovernmentBuildingIcon from './icons/GovernmentBuildingIcon';
import DotsGridIcon from './icons/DotsGridIcon';
import ViewGridIcon from './icons/ViewGridIcon';

export const CATEGORIES = [
    { name: 'All', value: 'ALL', Icon: ViewGridIcon },
    { name: 'Medical', value: JobCategory.Medical, Icon: StethoscopeIcon },
    { name: 'IT', value: JobCategory.IT, Icon: LaptopIcon },
    { name: 'Education', value: JobCategory.Education, Icon: BookOpenIcon },
    { name: 'Construction', value: JobCategory.Construction, Icon: HammerIcon },
    { name: 'Hospitality', value: JobCategory.Hospitality, Icon: FoodIcon },
    { name: 'Sales', value: JobCategory.Sales, Icon: TagIcon },
    { name: 'Government', value: JobCategory.Government, Icon: GovernmentBuildingIcon },
    { name: 'Others', value: JobCategory.Others, Icon: DotsGridIcon },
] as const;
