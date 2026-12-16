import {
  Bot,
  Box,
  Building2,
  Mail,
  MessageSquare,
  TrendingUp,
  Workflow,
} from 'lucide-react';
import type { CoreServiceIcon } from '../data/nexamindData';

export const CORE_SERVICE_ICONS: Record<CoreServiceIcon, typeof Workflow> = {
  'business-automation': Workflow,
  '3d-website': Box,
  'email-automation': Mail,
  'whatsapp-automation': MessageSquare,
  'ai-agents': Bot,
  'marketing-automation': TrendingUp,
  'industry-solutions': Building2,
};
