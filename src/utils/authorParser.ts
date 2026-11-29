import { TeamMember } from '@/types';

export interface ParsedAuthor {
  rawName: string;
  cleanName: string;
  member: TeamMember | null;
  role?: string;
  avatar?: string;
}

export interface ContributorItem {
  id?: string;
  name: string;
  role: string;
  avatar?: string;
}

/**
 * Splits an author string by commas (، or ,) or newlines, respecting parentheses
 */
function splitAuthorTokens(str: string): string[] {
  if (!str) return [];
  const tokens: string[] = [];
  let current = '';
  let inParen = false;

  for (let i = 0; i < str.length; i++) {
    const char = str[i];
    if (char === '(' || char === '[' || char === '（') {
      inParen = true;
      current += char;
    } else if (char === ')' || char === ']' || char === '）') {
      inParen = false;
      current += char;
    } else if ((char === '،' || char === ',' || char === '\n') && !inParen) {
      if (current.trim()) {
        tokens.push(current.trim());
      }
      current = '';
    } else {
      current += char;
    }
  }

  if (current.trim()) {
    tokens.push(current.trim());
  }

  return tokens;
}

/**
 * Parses author string into individual contributor items with name and custom role
 */
export function parseAuthorStringToItems(
  authorStr: string = '',
  teamMembers: TeamMember[] = []
): ContributorItem[] {
  if (!authorStr || !authorStr.trim()) return [];

  const tokens = splitAuthorTokens(authorStr);
  return tokens.map((token, index) => {
    const match = token.match(/^(.*?)\s*[\(\[（](.*?)[\)\]）]\s*$/);
    let rawName = token;
    let customRole = '';
    if (match) {
      rawName = match[1];
      customRole = match[2].trim();
    }
    const cleanName = rawName.replace(/^[@#\s]+/, '').trim();
    const matched = teamMembers.find((m) => {
      if (!m?.name_fa) return false;
      const mName = m.name_fa.trim().toLowerCase();
      const cName = cleanName.toLowerCase();
      return mName === cName || mName.includes(cName) || cName.includes(mName);
    });

    return {
      id: matched?.id || `contributor-${index}-${cleanName}`,
      name: cleanName,
      role: customRole || matched?.role_fa || '',
      avatar: matched?.avatar_url || ''
    };
  });
}

/**
 * Serializes contributor items into a standardized string with roles:
 * "@نام (نقش)، @نام (نقش)"
 */
export function serializeItemsToAuthorString(items: ContributorItem[]): string {
  if (!items || items.length === 0) return '';
  return items
    .filter((it) => it.name && it.name.trim().length > 0)
    .map((it) => {
      const cleanName = it.name.replace(/^[@#\s]+/, '').trim();
      const cleanRole = it.role ? it.role.trim() : '';
      if (cleanRole) {
        return `@${cleanName} (${cleanRole})`;
      }
      return `@${cleanName}`;
    })
    .join('، ');
}

/**
 * Checks if a given member name is present in the author string
 */
export function isMemberInAuthorString(authorStr?: string, memberName?: string): boolean {
  if (!authorStr || !memberName) return false;
  const items = parseAuthorStringToItems(authorStr);
  const mName = memberName.trim().toLowerCase();
  return items.some((it) => {
    const tl = it.name.toLowerCase();
    return tl === mName || mName.includes(tl) || tl.includes(mName);
  });
}

/**
 * Toggles a member into or out of the author string with their default role
 */
export function toggleMemberInAuthorString(
  currentAuthorStr: string = '',
  memberName: string,
  defaultRole: string = ''
): string {
  const cleanMemberName = memberName.replace(/^[@#\s]+/, '').trim();
  if (!cleanMemberName) return currentAuthorStr;

  const items = parseAuthorStringToItems(currentAuthorStr);
  const mName = cleanMemberName.toLowerCase();
  const existingIdx = items.findIndex((it) => {
    const tl = it.name.toLowerCase();
    return tl === mName || mName.includes(tl) || tl.includes(mName);
  });

  if (existingIdx >= 0) {
    items.splice(existingIdx, 1);
  } else {
    items.push({
      name: cleanMemberName,
      role: defaultRole || 'همکار'
    });
  }

  return serializeItemsToAuthorString(items);
}

/**
 * Parses author string into an array of individual parsed author objects
 */
export function parseMultipleAuthors(
  authorString: string | undefined,
  teamMembers: TeamMember[] = [],
  defaultTitle?: string
): ParsedAuthor[] {
  if (!authorString || !authorString.trim()) {
    const defaultName = 'M. Nazir Yosuf';
    const matched = teamMembers.find((m) => m.name_fa.includes('نذیر') || m.name_fa.includes('Nazir'));
    return [{
      rawName: defaultName,
      cleanName: defaultName,
      member: matched || null,
      role: defaultTitle || matched?.role_fa || 'سردبیر ارشد / پژوهشگر',
      avatar: matched?.avatar_url || ''
    }];
  }

  const items = parseAuthorStringToItems(authorString, teamMembers);
  if (items.length === 0) {
    const clean = authorString.replace(/^[@#\s]+/, '').trim();
    return [{
      rawName: authorString,
      cleanName: clean,
      member: null,
      role: defaultTitle,
      avatar: ''
    }];
  }

  return items.map((it) => {
    const matched = teamMembers.find((m) => {
      if (!m?.name_fa) return false;
      const mName = m.name_fa.trim().toLowerCase();
      const cName = it.name.toLowerCase();
      return mName === cName || mName.includes(cName) || cName.includes(mName);
    });

    return {
      rawName: it.role ? `@${it.name} (${it.role})` : `@${it.name}`,
      cleanName: it.name,
      member: matched || null,
      role: it.role || matched?.role_fa || defaultTitle,
      avatar: matched?.avatar_url || ''
    };
  });
}
