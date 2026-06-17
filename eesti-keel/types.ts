export interface WordDetailsRoot {
  word: Word
  lexemes: Lexeme[]
  wordRelationDetails: WordRelationDetails
  firstDefinitionValue: any
  activeTagComplete: boolean
}

export interface Word {
  wordId: number
  wordValue: string
  wordValuePrese: string
  homonymNr: number
  lang: string
  morphophonoForm: string
  prefixoid: boolean
  suffixoid: boolean
  foreign: boolean
  lexemesTagNames: string[]
  datasetCodes: string[]
  paradigms: Paradigm[]
  wordOsUsages: WordOsUsage[]
  wordOsMorph: WordOsMorph
  lastActivityEventOn: string
  manualEventOn: string
  wordPublic: boolean
  public: boolean
  wwUnif: boolean
  wwLite: boolean
  wwOs: boolean
}

export interface Paradigm {
  paradigmId: number
  comment: any
  inflectionType: string
  inflectionTypeNr: string
  wordClass: string
  forms: Form[]
  formsExist: boolean
}

export interface Form {
  id: number
  value: string
  valuePrese: string
  components: any
  displayForm: string
  morphCode: string
  morphValue: string
  morphFrequency: any
  formFrequency: any
}

export interface WordOsUsage {
  createdBy: string
  createdOn: string
  modifiedBy: string
  modifiedOn: string
  id: number
  wordId: number
  value: string
  valuePrese: string
  orderBy: number
  public: boolean
  wwUnif: boolean
  wwLite: boolean
  wwOs: boolean
}

export interface WordOsMorph {
  createdBy: string
  createdOn: string
  modifiedBy: string
  modifiedOn: string
  id: number
  wordId: number
  value: string
  valuePrese: string
  public: boolean
  wwUnif: boolean
  wwLite: boolean
  wwOs: boolean
}

export interface Lexeme {
  lexemeWord: LexemeWord
  meaning: Meaning
  lexemeId: number
  wordId: number
  meaningId: number
  datasetCode: string
  datasetName: string
  level1: number
  level2: number
  levels: string
  lexemeValueStateCode: any
  lexemeValueState: any
  lexemeProficiencyLevelCode?: string
  lexemeProficiencyLevel?: LexemeProficiencyLevel
  reliability: any
  weight: number
  orderBy: number
  tags: string[]
  pos?: Po[]
  derivs: any
  registers: any
  regions: any
  governments: any[]
  grammars: Grammar[]
  usages: Usage[]
  freeforms: any[]
  notes: any[]
  noteLangGroups: any[]
  lexemeRelations: any[]
  primaryCollocations: PrimaryCollocation[]
  secondaryCollocations: SecondaryCollocation[]
  collocationMembers: any[]
  collocationMemberMeanings: CollocationMemberMeaning[]
  sourceLinks: SourceLink3[]
  meaningWords: any
  synonymLangGroups: SynonymLangGroup[]
  lexemeVariants: any[]
  collocationsExist: boolean
  collocationMemberMeaningCandidacyExist: boolean
  lexemeOrMeaningClassifiersExist: boolean
  classifiersExist: boolean
  word: boolean
  collocation: boolean
  public: boolean
  wwUnif: boolean
  wwLite: boolean
  wwOs: boolean
}

export interface LexemeWord {
  wordId: number
  wordValue: string
  wordValuePrese: string
  homonymNr: number
  lang: string
  morphophonoForm: string
  prefixoid: boolean
  suffixoid: boolean
  foreign: boolean
  lexemesTagNames: string[]
  datasetCodes: string[]
  paradigms: Paradigm2[]
  wordOsUsages: WordOsUsage2[]
  wordOsMorph: WordOsMorph2
  lastActivityEventOn: string
  manualEventOn: string
  wordPublic: boolean
  public: boolean
  wwUnif: boolean
  wwLite: boolean
  wwOs: boolean
}

export interface Paradigm2 {
  paradigmId: number
  comment: any
  inflectionType: string
  inflectionTypeNr: string
  wordClass: string
  forms: Form2[]
  formsExist: boolean
}

export interface Form2 {
  id: number
  value: string
  valuePrese: string
  components: any
  displayForm: string
  morphCode: string
  morphValue: string
  morphFrequency: any
  formFrequency: any
}

export interface WordOsUsage2 {
  createdBy: string
  createdOn: string
  modifiedBy: string
  modifiedOn: string
  id: number
  wordId: number
  value: string
  valuePrese: string
  orderBy: number
  public: boolean
  wwUnif: boolean
  wwLite: boolean
  wwOs: boolean
}

export interface WordOsMorph2 {
  createdBy: string
  createdOn: string
  modifiedBy: string
  modifiedOn: string
  id: number
  wordId: number
  value: string
  valuePrese: string
  public: boolean
  wwUnif: boolean
  wwLite: boolean
  wwOs: boolean
}

export interface Meaning {
  meaningId: number
  firstWordValue: any
  lexemeIds: any
  definitions: Definition[]
  definitionLangGroups: DefinitionLangGroup[]
  lexemes: any
  lexemeLangGroups: any
  lexemeDatasetCodes: any
  domains: any[]
  semanticTypes: SemanticType[]
  freeforms: Freeform[]
  learnerComments: any[]
  images: Image[]
  medias: any[]
  forums: any[]
  noteLangGroups: any[]
  relations: any[]
  viewRelations: any[]
  synonymLangGroups: any
  tags: any
  activeTagComplete: boolean
  lastActivityEventOn: any
  lastApproveEventOn: any
  manualEventOn: any
  public: boolean
  wwUnif: boolean
  wwLite: boolean
  wwOs: boolean
}

export interface Definition {
  id: number
  value: string
  valuePrese: string
  lang: string
  orderBy: number
  typeCode: string
  typeValue: string
  datasetCodes: string[]
  notes: any
  sourceLinks?: SourceLink[]
  editDisabled: boolean
  public: boolean
  wwUnif: boolean
  wwLite: boolean
  wwOs: boolean
}

export interface SourceLink {
  contentKey: any
  id: number
  name: string
  sourceId: number
  sourceName: string
  orderBy: number
}

export interface DefinitionLangGroup {
  lang: string
  selected: boolean
  definitions: Definition2[]
}

export interface Definition2 {
  id: number
  value: string
  valuePrese: string
  lang: string
  orderBy: number
  typeCode: string
  typeValue: string
  datasetCodes: string[]
  notes: any
  sourceLinks?: SourceLink2[]
  editDisabled: boolean
  public: boolean
  wwUnif: boolean
  wwLite: boolean
  wwOs: boolean
}

export interface SourceLink2 {
  contentKey: any
  id: number
  name: string
  sourceId: number
  sourceName: string
  orderBy: number
}

export interface SemanticType {
  name: string
  code: string
  value: string
}

export interface Freeform {
  createdBy: any
  createdOn: any
  modifiedBy: any
  modifiedOn: any
  id: number
  parentId: any
  freeformTypeCode: string
  freeformTypeValue: string
  value: string
  valuePrese: string
  lang: any
  orderBy: number
  sourceLinks: any
  public: boolean
  wwUnif: boolean
  wwLite: boolean
  wwOs: boolean
}

export interface Image {
  createdBy: any
  createdOn: any
  modifiedBy: any
  modifiedOn: any
  id: number
  meaningId: any
  title: any
  url: string
  objectFilename: any
  orderBy: any
  sourceLinks: any
  public: boolean
  wwUnif: boolean
  wwLite: boolean
  wwOs: boolean
}

export interface LexemeProficiencyLevel {
  name: string
  code: string
  value: string
}

export interface Po {
  name: string
  code: string
  value: string
}

export interface Grammar {
  createdBy: string
  createdOn: string
  modifiedBy: string
  modifiedOn: string
  id: number
  value: string
  valuePrese: string
  lang: string
  orderBy: number
  public: boolean
  wwUnif: boolean
  wwLite: boolean
  wwOs: boolean
}

export interface Usage {
  createdBy: string
  createdOn: string
  modifiedBy: string
  modifiedOn: string
  id: number
  value: string
  valuePrese: string
  lang: string
  orderBy: number
  translations: any
  sourceLinks: any
  public: boolean
  wwUnif: boolean
  wwLite: boolean
  wwOs: boolean
}

export interface PrimaryCollocation {
  posGroupCode: string
  posGroupValue: string
  relGroups: RelGroup[]
}

export interface RelGroup {
  relGroupCode: string
  relGroupValue: string
  collocations: Collocation[]
}

export interface Collocation {
  lexemeId: number
  wordId: number
  wordValue: string
  usages?: Usage2[]
  members: Member[]
  groupOrder?: number
  headwordCollocMemberId: number
}

export interface Usage2 {
  createdBy: any
  createdOn: any
  modifiedBy: any
  modifiedOn: any
  id: number
  value: string
  valuePrese: string
  lang: string
  orderBy: number
  translations: any
  sourceLinks: any
  public: boolean
  wwUnif: boolean
  wwLite: boolean
  wwOs: boolean
}

export interface Member {
  id: number
  datasetCode: string
  collocLexemeId: number
  memberLexemeId: number
  memberMeaningId: number
  memberWordId: number
  memberWordValue: string
  homonymNr: number
  lang: string
  memberFormId: number
  memberFormValue: string
  morphCode: string
  morphValue: string
  conjunctLexemeId?: number
  conjunctValue?: string
  posGroupCode?: string
  posGroupValue?: string
  relGroupCode?: string
  relGroupValue?: string
  weight: number
  weightLevel: any
  memberOrder: number
  groupOrder?: number
  definitionValues: any
}

export interface SecondaryCollocation {
  lexemeId: number
  wordId: number
  wordValue: string
  usages?: Usage3[]
  members: Member2[]
  groupOrder: any
  headwordCollocMemberId: number
}

export interface Usage3 {
  createdBy: any
  createdOn: any
  modifiedBy: any
  modifiedOn: any
  id: number
  value: string
  valuePrese: string
  lang: string
  orderBy: number
  translations: any
  sourceLinks: any
  public: boolean
  wwUnif: boolean
  wwLite: boolean
  wwOs: boolean
}

export interface Member2 {
  id: number
  datasetCode: string
  collocLexemeId: number
  memberLexemeId: number
  memberMeaningId: number
  memberWordId: number
  memberWordValue: string
  homonymNr: number
  lang: string
  memberFormId: number
  memberFormValue: string
  morphCode: string
  morphValue: any
  conjunctLexemeId?: number
  conjunctValue?: string
  posGroupCode?: string
  posGroupValue: any
  relGroupCode?: string
  relGroupValue: any
  weight: number
  weightLevel: any
  memberOrder: number
  groupOrder?: number
  definitionValues: any
}

export interface CollocationMemberMeaning {
  wordId: number
  lexemeId: number
  meaningId: number
  definitionValues?: string[]
  selected: boolean
}

export interface SourceLink3 {
  contentKey: any
  id: number
  name: string
  sourceId: number
  sourceName: string
  orderBy: number
}

export interface SynonymLangGroup {
  lang: string
  selected: boolean
  synonyms: Synonym[]
  inexactSynonyms: any[]
}

export interface Synonym {
  type: string
  meaningId?: number
  relationId?: number
  words: Word2[]
  wordLang: string
  weight: number
  orderBy: number
}

export interface Word2 {
  wordId: number
  wordValue: string
  wordValuePrese: string
  homonymNr: number
  homonymsExist: boolean
  lang: string
  wordTypeCodes: any
  prefixoid: boolean
  suffixoid: boolean
  foreign: boolean
  lexemeId?: number
  lexemeLevels?: string
  lexemeValueStateCode: any
  lexemeRegisterCodes?: string[]
  lexemePublic: boolean
}

export interface WordRelationDetails {
  wordSynRelations: any
  primaryWordRelationGroups: PrimaryWordRelationGroup[]
  secondaryWordRelationGroups: any[]
  wordGroups: any[]
  groupRelationExists: boolean
}

export interface PrimaryWordRelationGroup {
  id: any
  groupTypeCode: string
  groupTypeLabel: string
  members: Member3[]
}

export interface Member3 {
  id: number
  lexemeId: any
  meaningId: any
  wordId: number
  wordValue: string
  wordValuePrese: string
  wordLang: string
  wordHomonymNr: any
  wordAspectCode: any
  wordTypeCodes?: string[]
  prefixoid: boolean
  suffixoid: boolean
  foreign: boolean
  homonymsExist: boolean
  relTypeCode: string
  relTypeLabel: string
  orderBy: number
  groupId: any
  groupWordRelTypeCode: any
  public: boolean
  wwUnif: boolean
  wwLite: boolean
  wwOs: boolean
}


export interface SearchMeaningResponse {
  meaningCount: number
  wordCount: number
  resultCount: number
  results: SearchMeaningResult[]
  resultExist: boolean
  resultDownloadNow: boolean
  resultDownloadLater: boolean
}

export interface SearchMeaningResult {
  meaningId: number
  meaningDomains: any
  meaningWords: SearchMeaningMeaningWord[]
  meaningWordsExist: boolean
}

export interface SearchMeaningMeaningWord {
  wordId: number
  wordValue: string
  wordValuePrese: string
  homonymNr: number
  lang: string
  wordTypeCodes: any
  prefixoid: boolean
  suffixoid: boolean
  foreign: boolean
  matchingWord: boolean
  mostPreferred: boolean
  leastPreferred: boolean
  datasetCodes: string[]
  variantWordValues: any
  public: boolean
}
