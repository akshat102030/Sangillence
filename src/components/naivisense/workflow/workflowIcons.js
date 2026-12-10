import {
  ClipboardCheck,
  Home,
  Lightbulb,
  Target,
  TrendingUp,
  UserCheck,
} from 'lucide-react';

export const WORKFLOW_ICON_MAP = {
  userCheck: UserCheck,
  clipboardCheck: ClipboardCheck,
  lightbulb: Lightbulb,
  target: Target,
  home: Home,
  trendingUp: TrendingUp,
};

export function getWorkflowStageIcon(iconKey) {
  return WORKFLOW_ICON_MAP[iconKey] || UserCheck;
}
