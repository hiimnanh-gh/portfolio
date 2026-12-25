import { IDENTITY } from "../profile/identity.js";
import { CONTACT } from "../profile/contact.js";
import { AVAILABILITY } from "../profile/availability.js";
import { SOCIAL_LINKS } from "../profile/socialLinks.js";
import { WORK_EXPERIENCE } from "../experience/workExperience.js";
import { ACADEMIC_EDUCATION } from "../education/academic.js";
import { CERTIFICATIONS } from "../education/certifications.js";
import { CAPABILITY_DISCIPLINES, SKILL_CATEGORIES } from "../skills/index.js";
import { ROBOTICS_CONTENT } from "../robotics/robotics.js";
import { EMBEDDED_CONTENT } from "../embedded/embedded.js";
import { TEACHING_PROGRAMS } from "../teaching/programs.js";
import { TEACHING_STATISTICS } from "../teaching/statistics.js";
import {
  formatDateRange,
  formatTemplate,
  getLocale,
  normalizeLang,
} from "../locales/index.js";

export function getProfileView(lang = "vi") {
  const code = normalizeLang(lang);
  return {
    fullName: IDENTITY.fullName,
    displayName: IDENTITY.displayName,
    nickname: IDENTITY.nickname,
    siteUrl: IDENTITY.siteUrl,
    timezone: IDENTITY.timezone,
    utcOffset: IDENTITY.utcOffset,
    countryCode: IDENTITY.countryCode,
    location: IDENTITY.location[code],
    city: IDENTITY.city[code],
    primaryTitle: IDENTITY.titles.primary,
    secondaryTitle: IDENTITY.titles.secondary[code],
    combinedTitle: IDENTITY.titles.combined[code],
    availabilityLabel: AVAILABILITY.statusLabel[code],
    contact: CONTACT,
    socialLinks: SOCIAL_LINKS.map((item) => ({
      ...item,
      label: item.label[code],
    })),
  };
}

export function getExperienceView(lang = "vi") {
  const code = normalizeLang(lang);
  return WORK_EXPERIENCE.map((item) => ({
    id: item.id,
    startDate: item.startDate,
    endDate: item.endDate,
    isCurrent: item.isCurrent,
    periodLabel: formatDateRange(item.startDate, item.endDate, code),
    employmentType: item.employmentType,
    companyUrl: item.companyUrl,
    evaluation: item.evaluation,
    studentAgeRange: item.studentAgeRange,
    technologies: item.technologies,
    ...item.content[code],
  }));
}

export function getEducationView(lang = "vi") {
  const code = normalizeLang(lang);
  return ACADEMIC_EDUCATION.map((item) => ({
    id: item.id,
    startDate: item.startDate,
    endDate: item.endDate,
    periodLabel: formatDateRange(item.startDate, item.endDate, code),
    status: item.status,
    ...item.content[code],
  }));
}

export function getCertificationsView(lang = "vi") {
  const code = normalizeLang(lang);
  return CERTIFICATIONS.map((item) => ({
    id: item.id,
    name: item.name,
    provider: item.provider,
    year: item.year,
    overallBand: item.overallBand,
    scaleMax: item.scaleMax,
    ...item.content[code],
  }));
}

export function getSkillCategoriesView(lang = "vi") {
  const code = normalizeLang(lang);
  return SKILL_CATEGORIES.map((category) => ({
    id: category.id,
    order: category.order,
    title: category.title[code],
    tiers: category.tiers.map((tier) => ({
      level: tier.level,
      label: tier.label[code],
      items: tier.items,
    })),
  }));
}

export function getCapabilityDisciplinesView(lang = "vi") {
  const code = normalizeLang(lang);
  return CAPABILITY_DISCIPLINES.map((group) => ({
    id: group.id,
    sculptureIndex: group.sculptureIndex,
    skillCategoryIds: group.skillCategoryIds,
    title: group.title[code],
    skills: group.skills,
  }));
}

export function getTeachingView(lang = "vi") {
  const code = normalizeLang(lang);
  const locale = getLocale(code);
  return {
    ...locale.teaching,
    studentAgeRange: TEACHING_PROGRAMS.studentAgeRange,
    workAreas: TEACHING_PROGRAMS.workAreas.map((area) => ({
      id: area.id,
      category: area.category,
      topics: area.topics,
      ...area.content[code],
    })),
    statistics: {
      nonCumulative: TEACHING_STATISTICS.nonCumulative,
      allowPlusSuffix: TEACHING_STATISTICS.allowPlusSuffix,
      items: TEACHING_STATISTICS.items.map((stat) => ({
        id: stat.id,
        value: stat.value,
        label: stat.label[code],
      })),
    },
    roadmapLevels: TEACHING_PROGRAMS.exampleStages.map((stage) => ({
      id: stage.id,
      code: stage.code,
      title: stage.content[code].title,
      description: stage.content[code].description,
      principle: stage.content[code].principle,
    })),
    roboticsPositioning: ROBOTICS_CONTENT.positioning[code],
    roboticsSimulationNote: ROBOTICS_CONTENT.simulationNote[code],
  };
}

export function getEmbeddedView(lang = "vi") {
  const code = normalizeLang(lang);
  return {
    id: EMBEDDED_CONTENT.id,
    positioning: EMBEDDED_CONTENT.positioning[code],
    status: EMBEDDED_CONTENT.status,
    summary: EMBEDDED_CONTENT.summary[code],
    topics: EMBEDDED_CONTENT.topics,
    learningPlan: EMBEDDED_CONTENT.learningPlan[code],
    honestyNote: EMBEDDED_CONTENT.honestyNote[code],
  };
}

export function getFooterColophon(lang = "vi") {
  const code = normalizeLang(lang);
  const locale = getLocale(code);
  return formatTemplate(locale.contact.footerNoteTemplate, {
    name: IDENTITY.fullName,
    location: IDENTITY.location[code],
  });
}
