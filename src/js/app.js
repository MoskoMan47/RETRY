const winMinBtn = document.getElementById('winMinBtn')
const winCloseBtn = document.getElementById('winCloseBtn')
const categoryButtons = Array.from(document.querySelectorAll('.cat-btn'))
const subButtons = Array.from(document.querySelectorAll('.sub-btn'))
const breadcrumb = document.getElementById('breadcrumbs')
const featureTitle = document.getElementById('featureTitle')
const featureHint = document.getElementById('featureHint')
const optionsBtn = document.getElementById('optionsBtn')
const runBtn = document.getElementById('runBtn')
const consoleBody = document.getElementById('consoleBody')
const clearConsole = document.getElementById('clearConsole')
const statusPill = document.querySelector('.con-st')
const savePathEl = document.getElementById('savePath')
const infoTextEl = document.getElementById('info-text')
const selectFileBtn = document.getElementById('btn-select-file')
const saveToBtn = document.getElementById('btn-save-to')
const selectFolderBtn = document.getElementById('btn-select-folder')

const filesCounterEl = document.getElementById('filesCounter')
const panelEmptyEl = document.getElementById('panel-empty')
const fileListEl = document.getElementById('file-list')
const btnSelectAll = document.getElementById('btn-select-all')
const btnDelete = document.getElementById('btn-delete')
const btnConfirm = document.getElementById('btn-confirm')
const filesPanel = document.querySelector('.files-panel')
const contentHeader = document.querySelector('.content-header')
const resizeHeaderActions = document.querySelector('.page-head-actions')
const stepperBar = document.querySelector('.stepper-bar')
const actionWrap = document.querySelector('.action-wrap')
const infoRow = document.querySelector('.note-row')
const consoleCard = document.querySelector('.console-card')
const checkMetaView = document.getElementById('checkMetaView')
const cleanPcView = document.getElementById('cleanPcView')
const downloadView = document.getElementById('downloadView')
const downloadTitle = document.getElementById('downloadTitle')
const downloadSubtitle = document.getElementById('downloadSubtitle')
const downloadUrlCardSub = document.getElementById('downloadUrlCardSub')
const downloadPlatformBadge = document.getElementById('downloadPlatformBadge')
const downloadHint = document.getElementById('downloadHint')
const downloadUrlInput = document.getElementById('downloadUrlInput')
const downloadProbeBtn = document.getElementById('downloadProbeBtn')
const downloadPasteBtn = document.getElementById('downloadPasteBtn')
const downloadStartBtn = document.getElementById('downloadStartBtn')
const downloadHistoryBtn = document.getElementById('downloadHistoryBtn')
const downloadPreviewTitle = document.getElementById('downloadPreviewTitle')
const downloadPreviewMeta = document.getElementById('downloadPreviewMeta')
const downloadPreviewVideo = document.getElementById('downloadPreviewVideo')
const downloadConsoleBody = document.getElementById('downloadConsoleBody')
const downloadConsoleStatus = document.getElementById('downloadConsoleStatus')
const downloadListCount = document.getElementById('downloadListCount')
const downloadDeleteSelected = document.getElementById('downloadDeleteSelected')
const downloadSelectAll = document.getElementById('downloadSelectAll')
const downloadEmpty = document.getElementById('downloadEmpty')
const downloadList = document.getElementById('downloadList')
const downloadSettingsOverlay = document.getElementById('downloadSettingsOverlay')
const downloadSettingsClose = document.getElementById('downloadSettingsClose')
const downloadSettingsCancel = document.getElementById('downloadSettingsCancel')
const downloadSettingsApply = document.getElementById('downloadSettingsApply')
const downloadSettingsTitle = document.getElementById('downloadSettingsTitle')
const downloadSettingsNote = document.getElementById('downloadSettingsNote')
const downloadQualityField = document.getElementById('downloadQualityField')
const downloadFormatField = document.getElementById('downloadFormatField')
const downloadVideoCodecField = document.getElementById('downloadVideoCodecField')
const downloadQuality = document.getElementById('downloadQuality')
const downloadProbeInSettings = document.getElementById('downloadProbeInSettings')
const downloadQualityProbeInfo = document.getElementById('downloadQualityProbeInfo')
const downloadFormat = document.getElementById('downloadFormat')
const downloadVideoCodec = document.getElementById('downloadVideoCodec')
const downloadFilename = document.getElementById('downloadFilename')
const downloadFacebookGroup = document.getElementById('downloadFacebookGroup')
const downloadYoutubeGroup = document.getElementById('downloadYoutubeGroup')
const downloadFbContentType = document.getElementById('downloadFbContentType')
const downloadFbPostMedia = document.getElementById('downloadFbPostMedia')
const downloadFbCookiesBrowser = document.getElementById('downloadFbCookiesBrowser')
const downloadFbWriteThumbnail = document.getElementById('downloadFbWriteThumbnail')
const downloadFbWriteDescription = document.getElementById('downloadFbWriteDescription')
const downloadFbContentTypeLabel = document.getElementById('downloadFbContentTypeLabel')
const downloadFbPostMediaLabel = document.getElementById('downloadFbPostMediaLabel')
const downloadFacebookModeHint = document.getElementById('downloadFacebookModeHint')
const downloadFbPostMediaField = downloadFbPostMedia?.closest('.tool-field') || null
const downloadFbWriteThumbnailField = document.getElementById('downloadFbWriteThumbnailField')
const downloadFbWriteDescriptionField = document.getElementById('downloadFbWriteDescriptionField')
const downloadYtPlaylistMode = document.getElementById('downloadYtPlaylistMode')
const downloadYtPlaylistLimit = document.getElementById('downloadYtPlaylistLimit')
const downloadSavePath = document.getElementById('downloadSavePath')
const downloadChooseSaveDir = document.getElementById('downloadChooseSaveDir')
const downloadMetadata = document.getElementById('downloadMetadata')
const downloadBatchUrls = document.getElementById('downloadBatchUrls')
const downloadProcessOverlay = document.getElementById('downloadProcessOverlay')
const downloadProcessTitle = document.getElementById('downloadProcessTitle')
const downloadProcessSub = document.getElementById('downloadProcessSub')
const downloadProcessFill = document.getElementById('downloadProcessFill')
const downloadProcessPct = document.getElementById('downloadProcessPct')
const downloadProcessState = document.getElementById('downloadProcessState')
const downloadProcessStop = document.getElementById('downloadProcessStop')
const downloadHistoryOverlay = document.getElementById('downloadHistoryOverlay')
const downloadHistoryClose = document.getElementById('downloadHistoryClose')
const downloadHistorySelectAll = document.getElementById('downloadHistorySelectAll')
const downloadHistoryRemove = document.getElementById('downloadHistoryRemove')
const downloadHistoryEmpty = document.getElementById('downloadHistoryEmpty')
const downloadHistoryList = document.getElementById('downloadHistoryList')
const downloadPreviewOverlay = document.getElementById('downloadPreviewOverlay')
const downloadPreviewClose = document.getElementById('downloadPreviewClose')
const downloadPreviewPlayer = document.getElementById('downloadPreviewPlayer')
const downloadPreviewModalTitle = document.getElementById('downloadPreviewModalTitle')
const downloadPreviewModalSub = document.getElementById('downloadPreviewModalSub')
const resizeView = document.getElementById('resizeView')
const resizeModeKicker = document.getElementById('resizeModeKicker')
const resizeModeTitle = document.getElementById('resizeModeTitle')
const resizeModeSub = document.getElementById('resizeModeSub')
const resizePresetGrid = document.getElementById('resizePresetGrid')
const resizePresetLabel = document.getElementById('resizePresetLabel')
const resizeWidth = document.getElementById('resizeWidth')
const resizeHeight = document.getElementById('resizeHeight')
const resizeFit = document.getElementById('resizeFit')
const resizeQuality = document.getElementById('resizeQuality')
const resizeSelectBtn = document.getElementById('resizeSelectBtn')
const resizeSettingsBtn = document.getElementById('resizeSettingsBtn')
const resizeSettingsOverlay = document.getElementById('resizeSettingsOverlay')
const resizeSettingsClose = document.getElementById('resizeSettingsClose')
const resizeSettingsCancel = document.getElementById('resizeSettingsCancel')
const resizeSettingsApply = document.getElementById('resizeSettingsApply')
const resizeSettingsSaveToBtn = document.getElementById('resizeSettingsSaveToBtn')
const resizeSettingsSavePath = document.getElementById('resizeSettingsSavePath')
const resizeRunBtn = document.getElementById('resizeRunBtn')
const resizeHistoryBtn = document.getElementById('resizeHistoryBtn')
const resizeCurrentSummary = document.getElementById('resizeCurrentSummary')
const resizeReadyCount = document.getElementById('resizeReadyCount')
const resizeReadySelectAll = document.getElementById('resizeReadySelectAll')
const resizeReadyDelete = document.getElementById('resizeReadyDelete')
const resizeReadyList = document.getElementById('resizeReadyList')
const resizeOutputEmpty = document.getElementById('resizeOutputEmpty')
const resizeOutputList = document.getElementById('resizeOutputList')
const resizeConsoleBody = document.getElementById('resizeConsoleBody')
const resizeHistoryOverlay = document.getElementById('resizeHistoryOverlay')
const resizeHistoryClose = document.getElementById('resizeHistoryClose')
const resizeHistorySelectAll = document.getElementById('resizeHistorySelectAll')
const resizeHistoryRemove = document.getElementById('resizeHistoryRemove')
const resizeHistoryEmpty = document.getElementById('resizeHistoryEmpty')
const resizeHistoryList = document.getElementById('resizeHistoryList')
const resizeDetailsOverlay = document.getElementById('resizeDetailsOverlay')
const resizeDetailsClose = document.getElementById('resizeDetailsClose')
const resizeDetailsTitle = document.getElementById('resizeDetailsTitle')
const resizeDetailsSub = document.getElementById('resizeDetailsSub')
const resizeDetailsBody = document.getElementById('resizeDetailsBody')
const resizeFxWrap = document.getElementById('resizeFxWrap')
const resizeFxCanvas = document.getElementById('resizeFxCanvas')
const resizeFxBlob = document.getElementById('resizeFxBlob')
const resizeFxLabel = document.getElementById('resizeFxLabel')
const resizeUnsavedOverlay = document.getElementById('resizeUnsavedOverlay')
const resizeUnsavedDiscard = document.getElementById('resizeUnsavedDiscard')
const resizeUnsavedApply = document.getElementById('resizeUnsavedApply')
let resizeSettingsSnapshot = ''
const resizeFxState = {
  initialized: false,
  running: false,
  frame: 0,
  t: 0,
  mouse: { x: 300, y: 100 },
  orbs: []
}
const processBusyOverlay = document.getElementById('processBusyOverlay')
const processBusyText = document.getElementById('processBusyText')
const processBusyClose = document.getElementById('processBusyClose')
const cleanPcRunBtn = document.getElementById('cleanPcRunBtn')
const pcProgressWrap = document.getElementById('pcProgressWrap')
const pcProgressFill = document.getElementById('pcProgressFill')
const pcProgressGlow = document.querySelector('.pc-progress-glow')
const pcProgressPct = document.getElementById('pcProgressPct')
const pcProgressLabel = document.getElementById('pcProgressLabel')
const pcTaskIcon = document.getElementById('pcTaskIcon')
const pcTaskTitle = document.getElementById('pcTaskTitle')
const pcTaskDetail = document.getElementById('pcTaskDetail')
const pcFilesCleaned = document.getElementById('pcFilesCleaned')
const pcMbFreed = document.getElementById('pcMbFreed')
const pcIssuesFixed = document.getElementById('pcIssuesFixed')
const pcLogFeed = document.getElementById('pcLogFeed')
const pcTargetCount = document.getElementById('pcTargetCount')
const pcPreflightOverlay = document.getElementById('pcPreflightOverlay')
const pcPreflightApps = document.getElementById('pcPreflightApps')
const pcPreflightClose = document.getElementById('pcPreflightClose')
const pcPreflightCloseApps = document.getElementById('pcPreflightCloseApps')
const checkDropZone = document.getElementById('checkDropZone')
const checkFileChips = document.getElementById('checkFileChips')
const checkMetaNew = document.getElementById('checkMetaNew')
const checkRunBtn = document.getElementById('checkRunBtn')
const checkOverlay = document.getElementById('checkOverlay')
const checkStateLoading = document.getElementById('checkStateLoading')
const checkStateResult = document.getElementById('checkStateResult')
const checkStatusLine = document.getElementById('checkStatusLine')
const checkStatusPill = document.getElementById('checkStatusPill')
const checkProgressFill = document.getElementById('checkProgressFill')
const checkProgressPct = document.getElementById('checkProgressPct')
const checkProgressEta = document.getElementById('checkProgressEta')
const checkSteps = document.getElementById('checkSteps')
const checkConsoleBody = document.getElementById('checkConsoleBody')
const checkConsoleStatus = document.getElementById('checkConsoleStatus')
const checkLoadingFile = document.getElementById('checkLoadingFile')
const checkResultTitle = document.getElementById('checkResultTitle')
const checkResultSub = document.getElementById('checkResultSub')
const checkResultRisk = document.getElementById('checkResultRisk')
const checkResultFields = document.getElementById('checkResultFields')
const checkResultType = document.getElementById('checkResultType')
const checkResultSample = document.getElementById('checkResultSample')
const checkRiskBadge = document.getElementById('checkRiskBadge')
const checkResultTabs = document.getElementById('checkResultTabs')
const checkSafeCount = document.getElementById('checkSafeCount')
const checkMediumCount = document.getElementById('checkMediumCount')
const checkRiskCount = document.getElementById('checkRiskCount')
const checkFilesWrap = document.getElementById('checkFilesWrap')
const checkFilesCount = document.getElementById('checkFilesCount')
const checkFilesList = document.getElementById('checkFilesList')
const checkTabResult = document.getElementById('checkTabResult')
const checkTabFiles = document.getElementById('checkTabFiles')
const checkTabInsights = document.getElementById('checkTabInsights')
const checkInsightSummary = document.getElementById('checkInsightSummary')
const checkInsightAreas = document.getElementById('checkInsightAreas')
const checkInsightPrimary = document.getElementById('checkInsightPrimary')
const checkInsightNotes = document.getElementById('checkInsightNotes')
const checkCloseResult = document.getElementById('checkCloseResult')
const mainArea = document.querySelector('.main-area')
const OUTPUT_DIR_KEY = 'metaretry_output_dir'
const COMPRESS_SETTINGS_KEY = 'metaretry_compress_settings'
const CONVERT_SETTINGS_KEY = 'metaretry_convert_settings'
const CLEAN_SETTINGS_KEY = 'metaretry_clean_settings'
const CHECK_SETTINGS_KEY = 'metaretry_check_metadata_settings'
const DOWNLOAD_SETTINGS_KEY = 'metaretry_download_settings'
const DOWNLOAD_HISTORY_KEY = 'metaretry_download_history'
const RESIZE_HISTORY_KEY = 'metaretry_resize_history'
const RESIZE_SETTINGS_KEY = 'metaretry_resize_settings'
const FILE_PANEL_STATES_KEY = 'metaretry_file_panel_states'
const CLEAN_PC_COOLDOWN_KEY = 'metaretry_clean_pc_next_allowed'
const PROCESS_STOP_CONFIRM_KEY = 'metaretry_process_stop_confirm'
const SETTINGS_KEY_PREFIX = 'metaretry_settings::'
const ANIM_MAP = [
  { sel: '.content-header', cls: 'anim-header' },
  { sel: '.stepper-bar', cls: 'anim-up-1' },
  { sel: '.action-card', cls: 'anim-up-2' },
  { sel: '.run-btn', cls: 'anim-up-3' },
  { sel: '.note-row', cls: 'anim-up-4' },
  { sel: '.console-card', cls: 'anim-up-5' },
  { sel: '.files-panel', cls: 'anim-right' }
]
const STEP_CLASSES = ['anim-step-1', 'anim-step-2', 'anim-step-3', 'anim-step-4', 'anim-step-5']
const processingOverlay = document.getElementById('processingOverlay')
const procCard = document.getElementById('procCard')
const stateProcessingEl = document.getElementById('stateProcessing')
const stateSuccessEl = document.getElementById('stateSuccess')
const stateErrorEl = document.getElementById('stateError')
const procTitleEl = document.getElementById('procTitle')
const procSubtitleEl = document.getElementById('procSubtitle')
const progressFillEl = document.getElementById('progressFill')
const progressPctEl = document.getElementById('progressPct')
const progressEtaEl = document.getElementById('progressEta')
const procStepsListEl = document.getElementById('procStepsList')
const procActionBtn = document.getElementById('procActionBtn')
const procStopBtn = document.getElementById('procStopBtn')
const processStopOverlay = document.getElementById('processStopOverlay')
const processStopDontAsk = document.getElementById('processStopDontAsk')
const processStopCancel = document.getElementById('processStopCancel')
const processStopConfirm = document.getElementById('processStopConfirm')
const compressSettingsOverlay = document.getElementById('compressSettingsOverlay')
const compressSettingsTitle = document.getElementById('compressSettingsTitle')
const compressSettingsSubtitle = document.getElementById('compressSettingsSubtitle')
const compressSettingsNote = document.getElementById('compressSettingsNote')
const compressSettingsClose = document.getElementById('compressSettingsClose')
const compressSettingsCancel = document.getElementById('compressSettingsCancel')
const compressSettingsApply = document.getElementById('compressSettingsApply')
const compressPresetGroup = document.getElementById('compressPresetGroup')
const imageSettingsGroup = document.getElementById('imageSettingsGroup')
const pdfSettingsGroup = document.getElementById('pdfSettingsGroup')
const videoSettingsGroup = document.getElementById('videoSettingsGroup')
const imageOutputFormat = document.getElementById('imageOutputFormat')
const imageMaxWidth = document.getElementById('imageMaxWidth')
const imagePreserveQuality = document.getElementById('imagePreserveQuality')
const pdfProfile = document.getElementById('pdfProfile')
const pdfColorImageResolution = document.getElementById('pdfColorImageResolution')
const videoTargetFormat = document.getElementById('videoTargetFormat')
const videoMaxHeight = document.getElementById('videoMaxHeight')
const videoAudioBitrate = document.getElementById('videoAudioBitrate')
const videoPreserveQuality = document.getElementById('videoPreserveQuality')
const compressUnsavedOverlay = document.getElementById('compressUnsavedOverlay')
const compressUnsavedDiscard = document.getElementById('compressUnsavedDiscard')
const compressUnsavedSave = document.getElementById('compressUnsavedSave')
const convertSettingsOverlay = document.getElementById('convertSettingsOverlay')
const convertSettingsTitle = document.getElementById('convertSettingsTitle')
const convertSettingsSubtitle = document.getElementById('convertSettingsSubtitle')
const convertModeNote = document.getElementById('convertModeNote')
const convertSettingsNote = document.getElementById('convertSettingsNote')
const convertSettingsClose = document.getElementById('convertSettingsClose')
const convertSettingsCancel = document.getElementById('convertSettingsCancel')
const convertSettingsApply = document.getElementById('convertSettingsApply')
const convertMp3Group = document.getElementById('convertMp3Group')
const convertMp4Group = document.getElementById('convertMp4Group')
const convertImageGroup = document.getElementById('convertImageGroup')
const mp4FormatGroup = document.getElementById('mp4FormatGroup')
const mp4OutputFormatField = document.getElementById('mp4OutputFormatField')
const imageConvertFormat = document.getElementById('imageConvertFormat')
const imageConvertFormatField = document.getElementById('imageConvertFormatField')
const imageConvertQuality = document.getElementById('imageConvertQuality')
const imageConvertMaxWidth = document.getElementById('imageConvertMaxWidth')
const mp4QualityGroup = document.getElementById('mp4QualityGroup')
const mp4Preset = document.getElementById('mp4Preset')
const mp4MaxHeight = document.getElementById('mp4MaxHeight')
const mp4Fps = document.getElementById('mp4Fps')
const mp4AudioBitrate = document.getElementById('mp4AudioBitrate')
const mp4Faststart = document.getElementById('mp4Faststart')
const mp3OutputFormat = document.getElementById('mp3OutputFormat')
const mp3OutputFormatField = document.getElementById('mp3OutputFormatField')
const mp3Bitrate = document.getElementById('mp3Bitrate')
const mp3Channels = document.getElementById('mp3Channels')
const mp3SampleRate = document.getElementById('mp3SampleRate')
const mp3Normalize = document.getElementById('mp3Normalize')
const convertUnsavedOverlay = document.getElementById('convertUnsavedOverlay')
const convertUnsavedDiscard = document.getElementById('convertUnsavedDiscard')
const convertUnsavedSave = document.getElementById('convertUnsavedSave')
const convertFormatRequiredOverlay = document.getElementById('convertFormatRequiredOverlay')
const convertFormatRequiredCancel = document.getElementById('convertFormatRequiredCancel')
const convertFormatRequiredOpen = document.getElementById('convertFormatRequiredOpen')
const cleanSettingsOverlay = document.getElementById('cleanSettingsOverlay')
const cleanSettingsClose = document.getElementById('cleanSettingsClose')
const cleanSettingsCancel = document.getElementById('cleanSettingsCancel')
const cleanSettingsApply = document.getElementById('cleanSettingsApply')
const checkSettingsOverlay = document.getElementById('checkSettingsOverlay')
const checkSettingsClose = document.getElementById('checkSettingsClose')
const checkSettingsCancel = document.getElementById('checkSettingsCancel')
const checkSettingsApply = document.getElementById('checkSettingsApply')
const checkScanDepth = document.getElementById('checkScanDepth')
const checkRiskSensitivity = document.getElementById('checkRiskSensitivity')
const checkIgnoreTechnical = document.getElementById('checkIgnoreTechnical')
const checkShowSafeFiles = document.getElementById('checkShowSafeFiles')
const checkVerboseConsole = document.getElementById('checkVerboseConsole')
const cleanModeGroup = document.getElementById('cleanModeGroup')
const cleanVideoGroup = document.getElementById('cleanVideoGroup')
const cleanImageGroup = document.getElementById('cleanImageGroup')
const cleanVideoQuality = document.getElementById('cleanVideoQuality')
const cleanVideoPreset = document.getElementById('cleanVideoPreset')
const cleanAudioBitrate = document.getElementById('cleanAudioBitrate')
const cleanImageFormat = document.getElementById('cleanImageFormat')
const cleanImageMaxWidth = document.getElementById('cleanImageMaxWidth')
const cleanAntiFingerprint = document.getElementById('cleanAntiFingerprint')
const cleanVerifyOutput = document.getElementById('cleanVerifyOutput')
const cleanResetFileDates = document.getElementById('cleanResetFileDates')
const cleanSizeOptimized = document.getElementById('cleanSizeOptimized')
const cleanTiktokProfile = document.getElementById('cleanTiktokProfile')
const cleanTiktokNormalizeFps = document.getElementById('cleanTiktokNormalizeFps')
const cleanTiktokNormalizeAudio = document.getElementById('cleanTiktokNormalizeAudio')
const cleanTiktokRebuildContainer = document.getElementById('cleanTiktokRebuildContainer')
const cleanFamilyTabs = document.getElementById('cleanFamilyTabs')
const cleanModeNote = document.getElementById('cleanModeNote')
const cleanUnsavedOverlay = document.getElementById('cleanUnsavedOverlay')
const cleanUnsavedDiscard = document.getElementById('cleanUnsavedDiscard')
const cleanUnsavedSave = document.getElementById('cleanUnsavedSave')
const onboardingOverlay = document.getElementById('onboardingOverlay')
const onboardingTitleEl = document.getElementById('onboardingTitle')
const onboardingCountEl = document.getElementById('onboardingCount')
const onboardingIconEl = document.getElementById('onboardingIcon')
const onboardingStepTitleEl = document.getElementById('onboardingStepTitle')
const onboardingStepDescEl = document.getElementById('onboardingStepDesc')
const onboardingPointsEl = document.getElementById('onboardingPoints')
const onboardingHintEl = document.getElementById('onboardingHint')
const onboardingProgressEl = document.getElementById('onboardingProgress')
const onboardingNextBtn = document.getElementById('onboardingNextBtn')
const onboardingBurst = document.getElementById('onboardingBurst')
const languageOverlay = document.getElementById('languageOverlay')
const languageKicker = document.getElementById('languageKicker')
const languageTitle = document.getElementById('languageTitle')
const languageSubtitle = document.getElementById('languageSubtitle')
const languageButtons = Array.from(document.querySelectorAll('.language-btn'))
const NAV_SUBS = {
  'nav-cleaner': 'cleaner-sub',
  'nav-compress': 'compress-sub',
  'nav-convert': 'convert-sub',
  'nav-format': 'resize-sub',
  'nav-download': 'download-sub'
}
const ONBOARDING_KEY = 'metaretry_onboarding_seen_v7'
const LANGUAGE_PROMPT_KEY = 'metaretry_language_prompt_seen_v4'
let ONBOARDING_STEPS = []

const VIDEO_EXTS = new Set(['.mp4', '.mkv', '.mov', '.avi', '.webm', '.flv', '.wmv', '.m4v', '.ts', '.mts', '.m2ts', '.3gp', '.mpg', '.mpeg'])
const AUDIO_EXTS = new Set(['.mp3', '.wav', '.aac', '.m4a', '.flac', '.ogg', '.opus', '.wma'])
const AUDIO_OUTPUT_FORMATS = new Set(['mp3', 'wav', 'm4a', 'm4r', 'flac', 'ogg', 'mp2', 'amr'])
const VIDEO_OUTPUT_FORMATS = new Set(['mp4', 'mov', 'mkv', 'webm', 'avi', 'm4v'])
const IMAGE_OUTPUT_FORMATS = new Set(['jpg', 'png', 'psd', 'tiff', 'webp', 'bmp', 'gif', 'heic', 'jp2', 'hdr', 'dds', 'exr', 'fts', 'heif', 'jfif', 'jpe', 'jps', 'mng', 'pam', 'pbm', 'pcd', 'pcx', 'pes', 'pfm', 'pgm', 'picon', 'pict', 'pnm', 'ppm', 'sgi', 'tga', 'wbmp', 'xbm', 'xpm', 'xwd'])
const IMAGE_EXTS = new Set(['.jpg', '.jpeg', '.jpe', '.jfif', '.png', '.webp', '.bmp', '.tif', '.tiff', '.gif', '.heic', '.heif', '.jp2', '.hdr', '.dds', '.exr', '.fts', '.jps', '.mng', '.pam', '.pbm', '.pcd', '.pcx', '.pes', '.pfm', '.pgm', '.picon', '.pict', '.pnm', '.ppm', '.psd', '.sgi', '.tga', '.wbmp', '.xbm', '.xpm', '.xwd'])
const PDF_EXTS = new Set(['.pdf'])
const PROCESS_STEPS = [
  { id: 'init', label: 'Initializing task' },
  { id: 'scan', label: 'Scanning targets' },
  { id: 'convert', label: 'Processing files' },
  { id: 'save', label: 'Saving output files' },
  { id: 'verify', label: 'Verifying integrity' }
]
const CHECK_STEPS = [
  { id: 'init', label: 'Preparing scan' },
  { id: 'read', label: 'Reading metadata' },
  { id: 'analyze', label: 'Analyzing fields' },
  { id: 'risk', label: 'Calculating risk' },
  { id: 'final', label: 'Finalizing report' }
]
const DEFAULT_COMPRESSION_SETTINGS = {
  image: { preset: 'normal', format: 'jpg', maxWidth: '1920', stripMetadata: false, preserveQuality: false },
  pdf: { preset: 'normal', profile: 'ebook', resolution: '110' },
  video: { preset: 'normal', targetFormat: 'mp4', maxHeight: '1080', audioBitrate: '160k', preserveQuality: false }
}
const DEFAULT_CONVERT_SETTINGS = {
  mp3: { outputFormat: 'empty', bitrate: '192k', channels: 'auto', sampleRate: 'auto', normalize: false, stripMetadata: false },
  mp4: { outputFormat: 'empty', quality: 'balanced', crf: 23, preset: 'medium', maxHeight: 0, fps: 0, audioBitrate: '192k', faststart: true, stripMetadata: false },
  image: { outputFormat: 'empty', quality: 'balanced', maxWidth: 0, stripMetadata: false }
}
let compressionSettingsDraft = null
let compressionSettingsDirty = false
let convertSettingsDraft = null
let convertSettingsDirty = false
let convertCapabilities = null
let pendingConvertFormatMode = 'mp3'
const customSelectMap = new Map()
let cleanSettingsDraft = null
let cleanSettingsDirty = false

const DEFAULT_CHECK_SETTINGS = {
  scanDepth: 'deep',
  riskSensitivity: 'balanced',
  ignoreTechnical: true,
  showSafeFiles: true,
  verboseConsole: true
}

const DEFAULT_DOWNLOAD_SETTINGS = {
  quality: 'best',
  format: 'mp4',
  videoCodec: 'auto',
  filename: 'title',
  saveMetadata: false,
  batchUrls: false,
  fbContentType: 'auto',
  fbPostMedia: 'first',
  fbCookiesBrowser: 'none',
  fbWriteThumbnail: false,
  fbWriteDescription: false,
  ytPlaylistMode: 'single',
  ytPlaylistLimit: 0
}

const DOWNLOAD_AUDIO_ONLY_FORMAT = 'mp3'

const DEFAULT_DOWNLOAD_QUALITY_OPTIONS = {
  tiktok: [
    { value: 'best', label: 'Best available' },
    { value: '1080', label: '1080p preferred' },
    { value: '720', label: '720p preferred' },
    { value: 'audio', label: 'Audio only' }
  ],
  instagram: [
    { value: 'best', label: 'Best available (Reel/Post)' },
    { value: '1080', label: '1080p preferred (if available)' },
    { value: '720', label: '720p fallback' },
    { value: 'audio', label: 'Audio only (when extractable)' }
  ],
  facebook: [
    { value: 'best', label: 'Best available (Reel/Video/Post)' },
    { value: '1080', label: '1080p preferred (if available)' },
    { value: '720', label: '720p fallback' },
    { value: 'audio', label: 'Audio only (for video posts)' }
  ],
  youtube: [
    { value: 'best', label: 'Best available (up to source max)' },
    { value: '1080', label: '1080p preferred (if available)' },
    { value: '720', label: '720p fallback' },
    { value: 'audio', label: 'Audio only' }
  ],
  pinterest: [
    { value: 'best', label: 'Best available (Pin video/image)' },
    { value: '1080', label: '1080p preferred (if available)' },
    { value: '720', label: '720p fallback' },
    { value: 'audio', label: 'Audio only (for video pins)' }
  ]
}

const DEFAULT_CLEAN_SETTINGS = {
  mode: 'deep',
  metadataFamilies: {
    document: true,
    exif: true,
    gps: true,
    iptc: true,
    xmp: true
  },
  videoQuality: 'balanced',
  videoPreset: 'medium',
  audioBitrate: '192k',
  imageFormat: 'keep',
  imageMaxWidth: '0',
  antiFingerprint: false,
  verifyOutput: true,
  resetFileDates: true,
  sizeOptimized: false,
  tiktokProfile: true,
  tiktokNormalizeFps: true,
  tiktokNormalizeAudio: true,
  tiktokRebuildContainer: true
}

const RESIZE_PRESETS = {
  video: [
    { key: 'tiktok-video', brand: 'TikTok', title: 'Video Format', size: '1080 x 1920', w: 1080, h: 1920 },
    { key: 'instagram-reel', brand: 'Instagram', title: 'Reel / Story', size: '1080 x 1920', w: 1080, h: 1920 },
    { key: 'youtube-video', brand: 'YouTube', title: 'Video Format', size: '1920 x 1080', w: 1920, h: 1080 },
    { key: 'youtube-shorts', brand: 'YouTube', title: 'Shorts', size: '1080 x 1920', w: 1080, h: 1920 },
    { key: 'tiktok-square', brand: 'TikTok', title: 'Square', size: '1080 x 1080', w: 1080, h: 1080 },
    { key: 'instagram-feed', brand: 'Instagram', title: 'Feed Portrait', size: '1080 x 1350', w: 1080, h: 1350 }
  ],
  image: [
    { key: 'instagram-square', brand: 'Instagram', title: 'Square Post', size: '1080 x 1080', w: 1080, h: 1080 },
    { key: 'instagram-story', brand: 'Instagram', title: 'Story', size: '1080 x 1920', w: 1080, h: 1920 },
    { key: 'instagram-portrait', brand: 'Instagram', title: 'Portrait', size: '1080 x 1350', w: 1080, h: 1350 },
    { key: 'facebook-post', brand: 'Facebook', title: 'Feed Image', size: '1200 x 630', w: 1200, h: 630 },
    { key: 'x-post', brand: 'X / Twitter', title: 'Post Landscape', size: '1600 x 900', w: 1600, h: 900 },
    { key: 'youtube-thumb', brand: 'YouTube', title: 'Thumbnail', size: '1280 x 720', w: 1280, h: 720 }
  ]
}

function isResizeVideoMode() {
  return state.activeSub === 'resize-video'
}

function getResizeModeKey() {
  return isResizeVideoMode() ? 'video' : 'image'
}
let onboardingIndex = 0
let currentLang = 'en'
let pcCleanTimer = null
let pcCountTimers = []
let pcCooldownTimer = null
let pcPendingTargets = []
let lastPcTargetPulseAt = 0

const state = {
  activeCategory: 'cleaner',
  activeSub: 'clean-metadata',
  compressMode: 'mp3',
  compressionType: 'image',
  inputPaths: [],
  selectedPaths: new Set(),
  confirmedPaths: new Set(),
  outputDir: '',
  isConfirmed: false,
  isCompressSettingsOpen: false,
  compressionSettings: JSON.parse(JSON.stringify(DEFAULT_COMPRESSION_SETTINGS)),
  convertSettings: JSON.parse(JSON.stringify(DEFAULT_CONVERT_SETTINGS)),
  isRunning: false,
  processState: 'idle',
  cleanSettings: JSON.parse(JSON.stringify(DEFAULT_CLEAN_SETTINGS)),
  checkMetaResult: null,
  processIndex: -1,
  processTimers: [],
  processStartAt: 0,
  processFailedStep: -1,
  processCancelRequested: false,
  processOverlayHidden: false,
  processStopPending: false,
  totalFiles: 0,
  completedFiles: 0,
  resultNotified: false,
  lastConfirmedCount: 0,
  checkMetaResults: [],
  checkSettings: JSON.parse(JSON.stringify(DEFAULT_CHECK_SETTINGS)),
  downloadSettings: JSON.parse(JSON.stringify(DEFAULT_DOWNLOAD_SETTINGS)),
  downloadPlatform: 'tiktok',
  downloadPlatformLabel: 'TikTok',
  downloadItems: [],
  downloadSelectedIds: new Set(),
  downloadHistory: [],
  downloadHistorySelectedIds: new Set(),
  resizeOutputs: [],
  resizeHistory: [],
  resizeReadySelectedPaths: new Set(),
  resizeHistorySelectedIds: new Set(),
  downloadStatus: { ok: false, online: false, toolReady: false, error: 'Checking download availability...' },
  downloadQualityCatalog: { tiktok: null, instagram: null, facebook: null, youtube: null, pinterest: null },
  downloadProbeBusy: false,
  isDownloading: false,
  pcCleanRunning: false,
  activeProcessLabel: ''
}

function getFilePanelWorkspaceKey(category = state.activeCategory, sub = state.activeSub) {
  if (category === 'convert') return `convert:${state.compressMode || 'mp4'}`
  if (category === 'compress') return `compress:${state.compressionType || 'image'}`
  if (category === 'resize') return `resize:${sub || 'resize-image'}`
  if (category === 'cleaner') return `cleaner:${sub || 'clean-metadata'}`
  return `${category || 'unknown'}:${sub || 'default'}`
}

function syncWorkspaceModeFromSub(category = state.activeCategory, subLabel = '') {
  const sub = state.activeSub || ''
  const label = String(subLabel || sub).toLowerCase()

  if (category === 'convert') {
    if (sub === 'convert-mp4' || label.includes('mp4')) state.compressMode = 'mp4'
    else if (sub === 'convert-mp3' || label.includes('mp3')) state.compressMode = 'mp3'
    else if (sub === 'convert-image' || label.includes('image')) state.compressMode = 'image'
    return
  }

  if (category === 'compress') {
    if (sub === 'compress-pdf' || label.includes('pdf')) state.compressionType = 'pdf'
    else if (sub === 'compress-video' || label.includes('video')) state.compressionType = 'video'
    else state.compressionType = 'image'
  }
}

function readFilePanelStates() {
  try {
    return JSON.parse(localStorage.getItem(FILE_PANEL_STATES_KEY) || '{}')
  } catch {
    return {}
  }
}

function writeFilePanelStates(value) {
  try {
    localStorage.setItem(FILE_PANEL_STATES_KEY, JSON.stringify(value || {}))
  } catch {
    // localStorage may be full or unavailable; file panel persistence is best-effort.
  }
}

function isPersistentFilePanelMode(category = state.activeCategory, sub = state.activeSub) {
  return ['convert', 'compress', 'resize'].includes(category)
    || (category === 'cleaner' && sub !== 'clean-pc')
}

function saveCurrentFilePanelState() {
  if (!isPersistentFilePanelMode()) return
  const states = readFilePanelStates()
  states[getFilePanelWorkspaceKey()] = {
    inputPaths: state.inputPaths,
    selectedPaths: Array.from(state.selectedPaths),
    confirmedPaths: Array.from(state.confirmedPaths),
    isConfirmed: state.isConfirmed,
    lastConfirmedCount: state.lastConfirmedCount,
    updatedAt: Date.now()
  }
  writeFilePanelStates(states)
}

function loadCurrentFilePanelState() {
  if (!isPersistentFilePanelMode()) {
    state.inputPaths = []
    state.selectedPaths = new Set()
    state.confirmedPaths = new Set()
    state.isConfirmed = false
    state.lastConfirmedCount = 0
    return
  }
  const saved = readFilePanelStates()[getFilePanelWorkspaceKey()] || {}
  const inputPaths = Array.isArray(saved.inputPaths) ? [...new Set(saved.inputPaths.filter(Boolean))] : []
  state.inputPaths = inputPaths
  state.selectedPaths = new Set((Array.isArray(saved.selectedPaths) ? saved.selectedPaths : []).filter((p) => inputPaths.includes(p)))
  state.confirmedPaths = new Set((Array.isArray(saved.confirmedPaths) ? saved.confirmedPaths : []).filter((p) => inputPaths.includes(p)))
  state.isConfirmed = Boolean(saved.isConfirmed && state.confirmedPaths.size > 0)
  state.lastConfirmedCount = Number(saved.lastConfirmedCount || state.confirmedPaths.size || 0)
}

function persistAndRenderFilePanel() {
  saveCurrentFilePanelState()
  renderFilePanel()
  renderCheckFileChips()
  updateRunAvailability()
}

const I18N = {
  en: {
    languagePrompt: {
      kicker: 'FIRST STEP',
      title: 'Choose your language',
      subtitle: 'Select the language you want to use for the full interface and onboarding guide.'
    },
    common: {
      settings: 'Settings',
      console: 'Console',
      clear: 'Clear',
      ready: 'ready',
      online: 'online',
      tools: 'Tools',
      premium: 'Premium AI Tools',
      filesPanel: 'Files Panel',
      selectAll: 'Select All',
      delete: 'Delete',
      confirm: 'Confirm',
      reviewFiles: 'Review files before processing',
      noFiles: 'No files added yet',
      realtimeLogs: 'Real-time logs - processing status - errors'
    },
    sidebar: {
      cleaner: 'Cleaner',
      cleanMetadata: 'Clean Metadata',
      cleanPc: 'Clean PC',
      checkMetadata: 'Check Metadata',
      compress: 'Compress',
      compressImage: 'Compress Image',
      compressPdf: 'Compress PDF',
      compressVideo: 'Compress Videos',
      convert: 'Convert',
      convertMp3: 'Convert mp3',
      convertMp4: 'Convert mp4',
      convertImage: 'Convert Image',
      resize: 'Resize',
      resizeImage: 'Resize Image',
      resizeVideo: 'Resize Videos',
      download: 'Download',
      downloadTiktok: 'TikTok',
      downloadInstagram: 'Instagram',
      downloadFacebook: 'Facebook',
      downloadYoutube: 'YouTube',
      downloadPinterest: 'Pinterest Video',
      advance: 'VirusScan',
      vip: 'SOON'
    },
    categories: {
      cleaner: { title: 'Metadata Cleaner', hint: '// select files > save to > confirm > run clean', action: 'Run - Clean Metadata', options: 'Cleaner Setting' },
      compress: { title: 'Compression Studio', hint: '// choose compression type > select files > save to > confirm', action: 'Run - Compress Image', options: 'Compress Setting' },
      convert: { title: 'Converter', hint: '// choose convert type > select files > save to > run', action: 'Run - Convert mp4', options: 'Convert Setting' },
      resize: { title: 'Resize Studio', hint: '// resize image or video dimensions > confirm > run', action: 'Run - Resize Image', actionVideo: 'Run - Resize Videos', options: 'Resize Setting' },
      download: { title: 'Downloader', hint: '// paste url > choose type > start download', action: 'Run - Download', options: 'Download Setting' },
      advance: { title: 'VirusScan', hint: '// advanced malware scanning is coming soon', action: 'Coming Soon', options: 'VirusScan Setting' }
    },
    workspace: {
      selectFile: 'Select File',
      selectFileSub: 'Pick single file',
      saveTo: 'Save to',
      saveToSub: 'Choose destination',
      selectFolder: 'Select Folder',
      selectFolderSub: 'Batch processing',
      saveToDefault: 'Save to: Not selected',
      noSelectionNeeded: 'No file selection needed. Runs directly on system targets.',
      steps: ['Select Files', 'Save to', 'Confirm', 'Check Panel', 'Clean']
    },
    check: {
      title: 'Check Metadata',
      subtitle: 'Scan any file to verify if metadata is still present.',
      newScan: 'New scan',
      run: 'Check Metadata - Run',
      dropTitle: 'Select file or drop here',
      dropSub: 'JPG, PNG, PDF, MP4, MP3 and more supported.',
      hint: 'Tip: choose files, confirm them in the File Panel, then run the scan to get a full report.',
      tabs: { result: 'Result', files: 'Files', insights: 'Insights' },
      safe: 'Safe',
      medium: 'Medium',
      risk: 'Risk'
    },
    onboarding: {
      next: 'Next',
      start: 'Start'
    },
    settings: {
      title: 'Settings',
      tabs: ['Profile', 'General', 'Notifications', 'Theme', 'Advanced'],
      langOptions: { en: 'English', fr: 'Francais' }
    },
    cleanPc: {
      title: 'Clean PC',
      subtitle: 'SYSTEM OPTIMIZER',
      readyTitle: 'Ready to scan',
      readyDetail: 'Select cleanup targets, then start a safe scan.',
      start: 'Start Clean',
      cleaning: 'Cleaning',
      complete: 'Complete',
      cleanedTitle: 'System Cleaned Successfully',
      cleanAgain: 'Clean Again',
      wait: 'Wait',
      targetTitle: 'Cleanup targets',
      targetSub: 'What Metaretry should inspect first.',
      safe: 'safe',
      selectedTargets: 'Selected targets',
      insight: 'Only selected targets are cleaned. Locked files are skipped safely and never force-deleted.',
      stats: ['FILES', 'MB FREED', 'ISSUES'],
      waitingLog: 'Waiting for cleanup scan...',
      targets: {
        'temporary-files': ['Temporary files', 'Windows temp and app leftovers'],
        'cache-folders': ['Cache folders', 'Browser and thumbnail cache candidates'],
        'ram-cache': ['RAM standby cache', 'Memory standby list and stale cached pages'],
        'browser-traces': ['Browser traces', 'Download cache, favicons, and safe temp assets'],
        'system-logs': ['System logs', 'Old diagnostic logs and crash report leftovers'],
        'recycle-traces': ['Recycle traces', 'Old references and empty cleanup paths']
      },
      preflightKicker: 'Before Clean PC',
      preflightTitle: 'Close heavy apps first',
      preflightText: 'Cleaning is safer when browsers, messengers, editors, and ad tools are closed. Metaretry will only close known interrupting apps, never system processes.',
      preflightChecking: 'Checking open apps...',
      preflightSafe: 'No interrupting apps detected. You can start cleaning safely.',
      preflightClose: 'Close',
      preflightCloseApps: 'Close interrupting apps'
    }
  },
  fr: {
    languagePrompt: {
      kicker: 'PREMIERE ETAPE',
      title: 'Choisissez votre langue',
      subtitle: "Choisissez la langue a utiliser pour toute l'interface et le guide de demarrage."
    },
    common: {
      settings: 'Parametres',
      console: 'Console',
      clear: 'Effacer',
      ready: 'pret',
      online: 'en ligne',
      tools: 'Outils',
      premium: 'Premium AI Tools',
      filesPanel: 'Panneau des fichiers',
      selectAll: 'Tout selectionner',
      delete: 'Supprimer',
      confirm: 'Confirmer',
      reviewFiles: 'Verifiez les fichiers avant le traitement',
      noFiles: 'Aucun fichier ajoute',
      realtimeLogs: 'Journaux en temps reel - etat - erreurs'
    },
    sidebar: {
      cleaner: 'Nettoyeur',
      cleanMetadata: 'Nettoyer les metadonnees',
      cleanPc: 'Nettoyer le PC',
      checkMetadata: 'Verifier les metadonnees',
      compress: 'Compresser',
      compressImage: 'Compresser image',
      compressPdf: 'Compresser PDF',
      compressVideo: 'Compresser videos',
      convert: 'Convertir',
      convertMp3: 'Convertir mp3',
      convertMp4: 'Convertir mp4',
      convertImage: 'Convertir image',
      resize: 'Redimensionner',
      resizeImage: 'Redimensionner image',
      resizeVideo: 'Redimensionner videos',
      download: 'Telecharger',
      downloadTiktok: 'TikTok',
      downloadInstagram: 'Instagram',
      downloadFacebook: 'Facebook',
      downloadYoutube: 'YouTube',
      downloadPinterest: 'Video Pinterest',
      advance: 'VirusScan',
      vip: 'SOON'
    },
    categories: {
      cleaner: { title: 'Nettoyeur de metadonnees', hint: '// selectionner > dossier de sortie > confirmer > lancer', action: 'Lancer - Nettoyer les metadonnees', options: 'Reglage Nettoyeur' },
      compress: { title: 'Studio de compression', hint: '// choisir le type > selectionner > sortie > confirmer', action: 'Lancer - Compresser image', options: 'Reglage Compression' },
      convert: { title: 'Convertisseur', hint: '// convertir en mp3/mp4 > selectionner > sortie > lancer', action: 'Lancer - Convertir en mp3', options: 'Reglage Conversion' },
      resize: { title: 'Studio de redimensionnement', hint: '// redimensionner image ou video > confirmer > lancer', action: 'Lancer - Redimensionner image', actionVideo: 'Lancer - Redimensionner videos', options: 'Reglage Redimensionnement' },
      download: { title: 'Telechargeur', hint: '// coller le lien > choisir le type > lancer', action: 'Lancer - Telecharger', options: 'Reglage Telechargement' },
      advance: { title: 'VirusScan', hint: '// analyse antivirus avancee bientot disponible', action: 'Bientot', options: 'Reglage VirusScan' }
    },
    workspace: {
      selectFile: 'Selectionner un fichier',
      selectFileSub: 'Choisir un seul fichier',
      saveTo: 'Enregistrer dans',
      saveToSub: 'Choisir la destination',
      selectFolder: 'Selectionner un dossier',
      selectFolderSub: 'Traitement par lot',
      saveToDefault: 'Enregistrer dans: non selectionne',
      noSelectionNeeded: "Aucune selection de fichier requise. Fonctionne directement sur les cibles du systeme.",
      steps: ['Selection', 'Sortie', 'Confirmation', 'Panneau', 'Nettoyage']
    },
    check: {
      title: 'Verifier les metadonnees',
      subtitle: 'Analysez un fichier pour verifier si des metadonnees sont encore presentes.',
      newScan: 'Nouveau scan',
      run: 'Verifier les metadonnees - Lancer',
      dropTitle: 'Selectionnez un fichier ou glissez-le ici',
      dropSub: 'JPG, PNG, PDF, MP4, MP3 et plus encore.',
      hint: 'Astuce: choisissez les fichiers, confirmez-les dans le panneau puis lancez le scan.',
      tabs: { result: 'Resultat', files: 'Fichiers', insights: 'Analyse' },
      safe: 'Sain',
      medium: 'Moyen',
      risk: 'Risque'
    },
    onboarding: {
      next: 'Suivant',
      start: 'Commencer'
    },
    settings: {
      title: 'Parametres',
      tabs: ['Profil', 'General', 'Notifications', 'Theme', 'Avance'],
      langOptions: { en: 'Anglais', fr: 'Francais' }
    },
    cleanPc: {
      title: 'Nettoyer le PC',
      subtitle: 'OPTIMISEUR SYSTEME',
      readyTitle: 'Pret a analyser',
      readyDetail: 'Selectionnez les cibles, puis lancez un nettoyage sur.',
      start: 'Demarrer',
      cleaning: 'Nettoyage',
      complete: 'Termine',
      cleanedTitle: 'Systeme nettoye avec succes',
      cleanAgain: 'Relancer',
      wait: 'Attendre',
      targetTitle: 'Cibles de nettoyage',
      targetSub: 'Ce que Metaretry doit inspecter en premier.',
      safe: 'sur',
      selectedTargets: 'Cibles choisies',
      insight: 'Seules les cibles selectionnees sont nettoyees. Les fichiers verrouilles sont ignores sans suppression forcee.',
      stats: ['FICHIERS', 'MO LIBERES', 'PROBLEMES'],
      waitingLog: 'En attente du scan de nettoyage...',
      targets: {
        'temporary-files': ['Fichiers temporaires', 'Temp Windows et restes d applications'],
        'cache-folders': ['Dossiers cache', 'Caches navigateur et miniatures'],
        'ram-cache': ['Cache RAM standby', 'Pages memoire obsoletes et cache stale'],
        'browser-traces': ['Traces navigateur', 'Cache telechargement, favicons et assets temporaires'],
        'system-logs': ['Journaux systeme', 'Anciens logs diagnostic et rapports crash'],
        'recycle-traces': ['Traces corbeille', 'Anciennes references et chemins nettoyables']
      },
      preflightKicker: 'Avant Clean PC',
      preflightTitle: 'Fermez les applications lourdes',
      preflightText: 'Le nettoyage est plus sur lorsque les navigateurs, messageries, editeurs et outils publicitaires sont fermes. Metaretry ferme uniquement les applications connues qui peuvent interrompre le nettoyage.',
      preflightChecking: 'Verification des applications ouvertes...',
      preflightSafe: 'Aucune application bloquante detectee. Vous pouvez lancer le nettoyage.',
      preflightClose: 'Fermer',
      preflightCloseApps: 'Fermer les applications'
    }
  }
}

let categoryMeta = {}

function addPressFx(el) {
  if (!el) return
  el.addEventListener('click', () => {
    el.classList.remove('press')
    void el.offsetWidth
    el.classList.add('press')
  })
}

function getScopedSettingsKey() {
  return `${SETTINGS_KEY_PREFIX}${getDeviceUuid()}`
}

function readAppSettings() {
  try {
    const raw = localStorage.getItem(getScopedSettingsKey()) || localStorage.getItem('metaretry_settings') || '{}'
    return JSON.parse(raw)
  } catch {
    return {}
  }
}

function writeAppSettings(next) {
  try {
    const current = readAppSettings()
    localStorage.setItem(getScopedSettingsKey(), JSON.stringify({ ...current, ...next }))
  } catch { }
}

function getLangPack(lang = currentLang) {
  return I18N[lang] || I18N.en
}

function getUiCopy(lang = currentLang) {
  switch (lang) {
    case 'ar':
      return {
        next: '??????',
        start: '????',
        saveChanges: '??? ?????????',
        saved: '?? ?????',
        cancel: '?????',
        close: '?????',
        discard: '?????',
        ready: '????',
        processing: '???? ?????',
        background: '???? ?? ???????',
        error: '???',
        saveToPrefix: '????? ??',
        saveToNotSelected: '????? ??: ??? ????',
        saveToNotRequired: '????? ??: ??? ?????',
        defaultInfo: '?? ???? ??????? ?????. ???? ?????? ??? ????? ??????.',
        checkInfoIdle: '???? ??????? ?? ???? ?????.',
        checkInfoReady: (count) => `${count} ??? ???? ???? ???????? ???????.`,
        cleanInfoIdle: '???? ??????? ???? ???? ????? ?? ?????? ?????.',
        cleanInfoReady: (count) => `${count} ??? ???? ?????? ???????? ???????.`,
        convertInfoReady: (count) => `${count} ??? ???? ???????.`,
        compressInfoReady: (count, type) => `${count} ??? ???? ?? ${type}.`,
        resizeInfoIdle: (type) => `Select ${type} file(s), choose destination, confirm, then run resize.`,
        resizeInfoReady: (count, type) => `${count} file(s) ready for ${type} resize.`
      }
    case 'fr':
      return {
        next: 'Suivant',
        start: 'Commencer',
        saveChanges: 'Enregistrer',
        saved: 'Enregistre',
        cancel: 'Annuler',
        close: 'Fermer',
        discard: 'Ignorer',
        ready: 'Pret',
        processing: 'Traitement',
        background: 'En arriere-plan',
        error: 'Erreur',
        saveToPrefix: 'Enregistrer vers',
        saveToNotSelected: 'Enregistrer vers : non selectionne',
        saveToNotRequired: 'Enregistrer vers : non requis',
        defaultInfo: "Aucune selection de fichier necessaire. Lance l'action directement sur les cibles systeme.",
        checkInfoIdle: 'Choisissez des fichiers puis lancez le scan.',
        checkInfoReady: (count) => `${count} fichier(s) pret(s) pour l'analyse metadata.`,
        cleanInfoIdle: 'Choisissez les fichiers, la destination, confirmez, puis lancez.',
        cleanInfoReady: (count) => `${count} fichier(s) pret(s) pour le nettoyage metadata.`,
        convertInfoReady: (count) => `${count} fichier(s) pret(s) pour la conversion.`,
        compressInfoReady: (count, type) => `${count} fichier(s) pret(s) pour ${type}.`,
        resizeInfoIdle: (type) => `Selectionnez un fichier ${type}, choisissez la destination, confirmez, puis lancez.`,
        resizeInfoReady: (count, type) => `${count} fichier(s) pret(s) pour le redimensionnement ${type}.`
      }
    default:
      return {
        next: 'Next',
        start: 'Start',
        saveChanges: 'Save Changes',
        saved: 'Saved',
        cancel: 'Cancel',
        close: 'Close',
        discard: 'Discard',
        ready: 'ready',
        processing: 'processing',
        background: 'preparing',
        error: 'error',
        saveToPrefix: 'Save to',
        saveToNotSelected: 'Save to: Not selected',
        saveToNotRequired: 'Save to: Not required',
        defaultInfo: 'No file selection needed. Runs directly on system targets.',
        checkInfoIdle: 'Select files, then run a scan.',
        checkInfoReady: (count) => `${count} file(s) ready for metadata scan.`,
        cleanInfoIdle: 'Select files, choose destination, confirm, then run.',
        cleanInfoReady: (count) => `${count} file(s) ready for metadata cleaning.`,
        convertInfoReady: (count) => `${count} file(s) ready for convert.`,
        compressInfoReady: (count, type) => `${count} file(s) ready for ${type}.`,
        resizeInfoIdle: (type) => `Select ${type} file(s), choose destination, confirm, then run resize.`,
        resizeInfoReady: (count, type) => `${count} file(s) ready for ${type} resize.`
      }
  }
}

function buildOnboardingSteps(lang = currentLang) {
  const isAr = lang === 'ar'
  return isAr ? [
    { title: '?????? ?? ?? Metaretry', stepTitle: '?? ???? ????? ???????', icon: '?', desc: '???? Metaretry ??? ????? ???????? ??????? ?????? ???????? ?????? ?? ????? ??? ?????. ??? ?????? ???? ????? ????????? ?????? ??? ??? ????? ??????.', hint: '???? ?? ???? ?? ????? ??? ???????.', points: ['?????? ?????? ??????? ??????? ??? ??????? ?????? ???????? ????? ???????.', '?? ??? ????? ????? ????? ?? ????? ????? ??? ??????? ?????? ??.', '???????? ?? ?????? ???? ?????? ?????????? ?????? ?????? ???????? ????? ?????.'] },
    { title: '???? ????? ??????', stepTitle: '?????? ?? ?????? ???????', icon: '1', desc: '???? ??????? ????? ??????? ?????. ??? ??????? ????? ??? ?????? ????? ??? ????? ??? mp3 ?? ??? ???????? ???????.', hint: '???? ?????? ?? ???? ?????? ?????? ???????.', points: ['??? Cleaner ???? ?????? ???????? ??????? ?? ?????? ?? ??????.', '??? Convert ???? ?????? ??????? ?? ????? ??? mp3 ?? mp4.', '??? Compress ?????? ??? ????? ?????? PDF ???????? ?? ???? ?? ??????.'] },
    { title: '???? ??????? ???? ????', stepTitle: '?????? ?? ?????? ?? ?????', icon: '2', desc: '?? ???? ?????? ??? ????? ??? ???????: ???? ???????? ?? ???? ????? ??? ???? ?? ?????? ?? ???? ???????? ?? ??? ??????? ???????? ?????? ????? Confirm.', hint: '?? Run ???? ??????? ??? ??? ???????.', points: ['??????? ???????? ???? ?? ???? ??????? ??? ??????.', '??????? ?? ??? ??????? ????????? ?? ??? ?? ???? ?? ????? ?? ???????.', '??? ??? ???? Confirm. ??? ??????? ??????? ???? ????????? ??? ????? ??? Run.', '?? Check Metadata ?? ????? ??? ???? ???? ??? Clean ?Convert ?Compress ?????? ??? ???? ?????.'] },
    { title: '???? ???? ???????', stepTitle: '???????? ??????? ??? ????', icon: '3', desc: '???? ??????? ???? ???? ????? ???. ?? ?????? ???? ???? ??? ?????? ?? ???? ????? ?? ??????? ???????.', hint: '???? ?? ?????? ?? ???? Confirm.', points: ['?????? Select All ??? ??? ??? ???? ?? ??????? ??????? ?????.', '??? ??? ??? ?? ?????? ???? ??? ???? ???? ???? ??? ??? ???????.', '?? Delete ???? ??????? ?? ????? ?????? ??????? ??? ??? ????? ?? ????? ????? ??????.'] },
    { title: '?????? ?????? ?? ????', stepTitle: '?? Options ???????? ???????', icon: '4', desc: '?? Options ????? ??? ?????? ????????. ????? ??? ???????? ??????? ????? ????? ??????? ???? ?? ???? ???? ?? ?????? ??? ?? ??????? ?????.', hint: '????? ?????? ???? ?? ????? ??????? ?????.', points: ['???? Clean Metadata ????? ?????? Quick ?? Deep ??????? ??? ??????? ??????? TikTok ????????.', '???? Convert ?Compress ????? ??? ?????? ?????? ??????? ?????? ???????? ???????.', '??? ??? Verify output ??????? ???????? ???? ??? ????? ?????? ????? ??????? ??? ???? ?????? ?????.'] },
    { title: '???? ????????? ??????', stepTitle: '???? ??????? ????', icon: '5', desc: 'Settings ????? ?? ??????? ??? ???? ?? ???? ????? ???. ?? ???? ????? ????? ????? ????? ?????? ???????? ??????????.', hint: '????????? ?????? ?????? ?? Options ?????? ??? ????.', points: ['??? Profile ???? ????? ??????? ??????? ??????? ?????? ??? ??? ??????.', 'General ?Theme ??????? ?? ????? ????? ?????? ??????? ????? ????????.', 'Notifications ???? ?????? ??????? ?????? ??????? ????? ?????? ????.', 'Advanced ????? ??? ?????? ???? ????? ???????.'] },
    { title: '???? ????? Check Metadata ???? ????', stepTitle: '??????? ???????? ??????????', icon: '6', desc: '???? ???? ???????? ??????? ?? ???? ????? ?????? ?? ?????? ????? ??????. ???? ?? ????? ??????? ??? ????? ??? ???? ?????? ????? ??? ??? ??? ???.', hint: 'Result ??????? Files ???????? Insights ???????.', points: ['????? Result ???? ?????? ?????? ??????: ?? ??? ??? ??? ??? ????? ??? ??? ???.', '????? Files ???? ?? ??? ??? ??? ????? ?? ??? ????? ???????.', '????? Insights ???? ??? ????? ??????? ?????? ??????? ??????? ???????.'] },
    { title: '????????? ?????? ??????', stepTitle: '?? ????? ???????', icon: '!', desc: '???? ?? Metaretry ?????? ??? ?????? ???????? ??????? ??? ?? ???? ??? ?????? ?????? ???? ?????? ???? ???? ???? ?? ???????? ???????.', hint: '???? ???? ??????. ?????? ????? ????????? ?? Settings ?? ?? ???.', points: ['???? ??? Settings > Notifications ?? ???? ??? ??????? ??????.', '???? ??? ??????? ?????? ???? ?? ???? ?????????.', '??? ???? ???????? ?? ???? ????? ????? ????? ????? ???????? ?? ????? ????? ?? ???? ?????? ??? ????? ??????.'] }
  ] : lang === 'fr' ? [
    { title: 'Bienvenue dans Metaretry', stepTitle: "Ce que fait l'application", icon: 'M', desc: "Metaretry regroupe le nettoyage des metadonnees, leur verification, la conversion et la compression dans un seul espace de travail. Ce guide explique l'ordre de travail correct avant votre premiere vraie operation.", hint: 'Lisez chaque etape puis continuez.', points: ['Utilisez la barre laterale pour changer de categorie.', "Chaque categorie met a jour l'espace central avec les outils correspondants.", 'La console du bas montre les etats, avertissements, verifications et erreurs.'] },
    { title: 'Choisissez la bonne categorie', stepTitle: 'Navigation laterale', icon: '1', desc: 'Commencez par la categorie adaptee a votre besoin. Certaines categories ont des sous-options comme Convertir en mp3 ou Verifier les metadonnees.', hint: 'Categorie puis sous-option.', points: ['Cleaner sert au travail sur les metadonnees.', 'Convert sert a produire du mp3 ou du mp4.', 'Compress reduit la taille des images, PDF et videos avec controle qualite.'] },
    { title: 'Preparez les fichiers correctement', stepTitle: 'Selection, revision, confirmation', icon: '2', desc: 'Dans la plupart des flux il faut suivre le meme ordre: choisir les fichiers, choisir la destination si necessaire, les revoir dans le panneau, les selectionner manuellement puis cliquer sur Confirm.', hint: 'Run reste verrouille tant que la selection nest pas confirmee.', points: ['Les fichiers apparaissent dans le panneau de droite.', 'Les fichiers ne sont pas confirmes automatiquement.', 'Seuls les fichiers confirmes sont traites avec Run.', 'Check Metadata ne demande pas de dossier de sortie.'] },
    { title: 'Comprenez le panneau des fichiers', stepTitle: 'La vraie selection se fait ici', icon: '3', desc: "Le panneau des fichiers n'est pas une simple liste. C'est ici que vous choisissez les fichiers reellement inclus dans la tache.", hint: 'Selectionnez puis confirmez.', points: ['Utilisez Select All seulement si vous voulez vraiment tout.', 'Un fichier visible mais non confirme ne sera pas traite.', 'Delete retire uniquement les fichiers de la file actuelle.'] },
    { title: 'Utilisez les options de chaque outil', stepTitle: 'Bouton Options et nettoyage', icon: '4', desc: 'Le bouton Options change selon loutil actif. Ouvrez-le avant les gros traitements si vous avez besoin dun nettoyage plus strict ou de meilleurs reglages de sortie.', hint: 'La categorie active decide quelle fenetre ouvre.', points: ['Clean Metadata propose Quick ou Deep, verification et options TikTok.', 'Convert et Compress permettent dajuster qualite, taille, vitesse et suppression des metadonnees.', 'Avec Verify output, le fichier exporte est verifie de nouveau.'] },
    { title: 'Comprenez les parametres', stepTitle: "Comportement global de l'application", icon: '5', desc: "Les parametres controlent toute l'application. Vous pouvez y changer la langue, la police, le zoom, les couleurs et les notifications.", hint: 'Les parametres sont separes des Options propres a chaque outil.', points: ['Profile enregistre le nom affiche et lavatar sur cet appareil.', 'General et Theme controlent la langue, le zoom, les couleurs et la presentation.', 'Notifications permettent dactiver les alertes Windows et le son.', 'Advanced contient des preferences plus profondes.'] },
    { title: 'Lisez correctement Check Metadata', stepTitle: 'Resultat, fichiers, analyse', icon: '6', desc: 'Check Metadata peut analyser un seul fichier ou un lot melange. La carte de resultat est divisee pour que vous puissiez comprendre le lot complet et chaque fichier individuellement.', hint: 'Result pour le resume, Files pour chaque fichier, Insights pour les causes.', points: ['Result montre combien de fichiers sont Safe, Medium ou Risk.', 'Files montre chaque fichier individuellement.', 'Insights explique les zones de risque principales.'] },
    { title: 'Notifications et fin', stepTitle: 'Ne manquez pas le resultat', icon: '!', desc: 'Metaretry peut vous notifier a la fin des traitements longs afin que vous ne restiez pas devant lecran.', hint: 'Cliquez sur Commencer pour entrer.', points: ['Activez les notifications Windows dans Settings > Notifications.', 'Choisissez le son et le volume puis enregistrez.', 'Si un traitement tourne encore, vous pouvez fermer la carte puis la rouvrir depuis le badge de statut.'] }
  ] : [
    { title: 'Welcome to Metaretry', stepTitle: 'What this app does', icon: 'M', desc: 'Metaretry gives you one workspace for metadata cleaning, metadata checking, conversion, and compression. This guide walks through the exact order of use so a new user can understand the app before starting the first real task.', hint: 'Read each step, then continue with Next.', points: ['Use the left sidebar to switch between Cleaner, Compress, Convert, and the other categories.', 'Each category changes the center workspace and the available actions for that tool only.', 'The console at the bottom always shows live status, warnings, verification messages, and errors.'] },
    { title: 'Choose the right category', stepTitle: 'Sidebar navigation', icon: '1', desc: 'Start by choosing the category that matches your goal. Some categories contain sub-options under them, for example Convert to mp3, Convert to mp4, Clean Metadata, or Check Metadata.', hint: 'Category first, then the matching sub-option.', points: ['Cleaner is for metadata work: removing hidden metadata or checking whether it still exists.', 'Convert is for turning supported audio/video into mp3 or mp4.', 'Compress is for reducing image, PDF, or video size with configurable quality settings.'] },
    { title: 'Prepare files correctly', stepTitle: 'Select, review, confirm', icon: '2', desc: 'Most workflows use the same preparation order: choose files, choose the save location if needed, review them in the File Panel, manually select the files you want, then click Confirm.', hint: 'Run stays locked until the current selection is confirmed.', points: ['Selected files appear in the Files Panel on the right.', 'Files are not auto-confirmed. You choose which ones stay selected in the panel.', 'After that, click Confirm. Only confirmed files are used when you press Run.', 'For Check Metadata, save location is not required. For Clean, Convert, and Compress, output location matters.'] },
    { title: 'Understand the File Panel', stepTitle: 'Selection happens there', icon: '3', desc: 'The File Panel is not only a list. It is the place where you decide which files are truly included in the current job.', hint: 'Select in the panel, then Confirm.', points: ['Use Select All only if you really want all visible files in the current task.', 'If a file is visible in the panel but not selected and not confirmed, Run should not process it.', 'Delete removes files from the current queue only, so you can rebuild the job before starting.'] },
    { title: 'Use tool-specific options', stepTitle: 'Options button and clean settings', icon: '4', desc: 'The Options button changes depending on the active tool. Open it before long jobs when you need stricter cleaning, better quality, stronger verification, or safer exports.', hint: 'The active category controls which options panel will open.', points: ['Inside Clean Metadata, you can choose Quick or Deep clean, output-related settings, verification, and TikTok hardening.', 'Inside Convert and Compress, use the options panel to balance quality, size, speed, and metadata stripping.', 'If Verify output is enabled, the app re-checks the exported file and fails the task if sensitive metadata still remains.'] },
    { title: 'Understand Settings', stepTitle: 'App preferences and behavior', icon: '5', desc: 'Settings control the application itself, not only one task. Use them to personalize the interface and adjust how the app behaves between launches.', hint: 'Settings changes are separate from tool-specific Options.', points: ['Profile lets you store your display name and avatar locally on this device.', 'General and Theme control language, font, zoom, visual style, and app colors.', 'Notifications let you enable Windows notifications, choose a sound, and set the sound volume.', 'Advanced contains deeper preferences such as interface behavior and app-level toggles.'] },
    { title: 'Check Metadata correctly', stepTitle: 'Read results the right way', icon: '6', desc: 'Check Metadata can scan one file or a mixed batch of files. The result card is divided into sections so you can understand both the full batch and each file individually.', hint: 'Result for summary, Files for per-file results, Insights for the main reasons.', points: ['Result shows the overall batch picture, including how many files are Safe, Medium, or Risk.', 'Files shows the inspected files one by one so you can see which exact file needs cleaning.', 'Insights explains the main metadata exposure areas and the most important reason for the current result.'] },
    { title: 'Notifications and finish', stepTitle: 'Do not miss the result', icon: '!', desc: 'Metaretry can notify you after long operations finish, so you do not need to watch the screen all the time. This is especially useful for larger batches.', hint: 'Click Start to enter the app. You can enable notifications immediately from Settings.', points: ['Open Settings > Notifications and press Enable to grant Windows notification permission.', 'Choose a notification sound and volume, then save the changes.', 'When a process is still running, you can close the processing card and reopen it from the status badge without losing the job.'] }
  ]
}

function buildCategoryMeta(lang = currentLang) {
  return getLangPack(lang).categories
}

function getCategorySettingLabel(category = state.activeCategory) {
  return getLangPack(currentLang).categories[category]?.options || 'Setting'
}

function getCleanPcCopy() {
  return getLangPack(currentLang).cleanPc || getLangPack('en').cleanPc
}

function getSavedLanguage() {
  const settings = readAppSettings()
  return ['en', 'fr'].includes(settings.lang) ? settings.lang : 'en'
}

function updateLanguagePromptUi() {
  const pack = getLangPack(currentLang)
  if (languageKicker) languageKicker.textContent = pack.languagePrompt.kicker
  if (languageTitle) languageTitle.textContent = pack.languagePrompt.title
  if (languageSubtitle) languageSubtitle.textContent = pack.languagePrompt.subtitle
}

function applyStaticTranslations() {
  const pack = getLangPack(currentLang)
  const ui = getUiCopy(currentLang)
  const set = (selector, text) => {
    const el = document.querySelector(selector)
    if (el) el.textContent = text
  }
  const setSub = (selector, text) => {
    const el = document.querySelector(selector)
    if (!el) return
    const label = el.querySelector('.sub-label')
    if (label) label.textContent = text
    else el.textContent = text
  }
  document.documentElement.lang = currentLang
  document.documentElement.dir = 'ltr'
  document.body.style.fontFamily = currentLang === 'fr'
    ? "'Geist', 'Outfit', 'Segoe UI', sans-serif"
    : "'Outfit', 'Segoe UI', sans-serif"
  categoryMeta = buildCategoryMeta(currentLang)
  ONBOARDING_STEPS = buildOnboardingSteps(currentLang)
  updateLanguagePromptUi()

  set('.nav-sec', pack.common.tools)
  set('.nav-sec:nth-of-type(2)', pack.common.premium)
  set('#nav-cleaner .nav-item-main span:last-child', pack.sidebar.cleaner)
  set('[data-sub="clean-metadata"]', pack.sidebar.cleanMetadata)
  set('[data-sub="clean-pc"]', pack.sidebar.cleanPc)
  set('[data-sub="check-metadata"]', pack.sidebar.checkMetadata)
  set('#nav-compress .nav-item-main span:last-child', pack.sidebar.compress)
  set('[data-sub="compress-image"]', pack.sidebar.compressImage)
  set('[data-sub="compress-pdf"]', pack.sidebar.compressPdf)
  set('[data-sub="compress-video"]', pack.sidebar.compressVideo)
  set('#nav-convert .nav-item-main span:last-child', pack.sidebar.convert)
  set('[data-sub="convert-mp3"]', pack.sidebar.convertMp3)
  set('[data-sub="convert-mp4"]', pack.sidebar.convertMp4)
  set('[data-sub="convert-image"]', pack.sidebar.convertImage)
  set('#nav-format .nav-item-main span:last-child', pack.sidebar.resize)
  set('[data-sub="resize-image"]', pack.sidebar.resizeImage)
  set('[data-sub="resize-video"]', pack.sidebar.resizeVideo)
  set('#nav-download .nav-item-main span:last-child', pack.sidebar.download)
  setSub('[data-sub="download-tiktok"]', pack.sidebar.downloadTiktok)
  setSub('[data-sub="download-instagram"]', pack.sidebar.downloadInstagram)
  setSub('[data-sub="download-facebook"]', pack.sidebar.downloadFacebook)
  setSub('[data-sub="download-youtube"]', pack.sidebar.downloadYoutube)
  setSub('[data-sub="download-pinterest"]', pack.sidebar.downloadPinterest)
  set('#nav-advance .nav-item-main span:last-child', pack.sidebar.advance)
  set('#nav-advance .soon-tag', pack.sidebar.vip)
  set('#btn-open-settings span', pack.common.settings)
  set('.user-st', `${pack.common.online}`)
  const userDot = document.querySelector('.user-st .dot')
  if (userDot) {
    const parent = userDot.parentElement
    if (parent) {
      parent.innerHTML = `<span class="dot"></span> ${pack.common.online}`
    }
  }
  set('.panel-title', pack.common.filesPanel)
  set('#btn-select-all', pack.common.selectAll)
  set('#btn-delete', pack.common.delete)
  set('#btn-confirm', pack.common.confirm)
  set('.panel-note', pack.common.reviewFiles)
  set('.emp-txt', pack.common.noFiles)
  set('.con-lbl', pack.common.console)
  set('#clearConsole', pack.common.clear)
  set('.con-foot', pack.common.realtimeLogs)
  if (statusPill && ['ready', 'pret', '????'].includes(statusPill.textContent.trim().toLowerCase())) statusPill.textContent = pack.common.ready
  set('#featureTitle', categoryMeta[state.activeCategory]?.title || categoryMeta.cleaner.title)
  set('#optionsBtn', getCategorySettingLabel(state.activeCategory))
  set('#checkMetaNew', pack.check.newScan)
  set('#checkRunBtn', pack.check.run)
  set('.check-card-title', pack.check.title)
  set('.check-card-sub', pack.check.subtitle)
  set('.check-drop-title', pack.check.dropTitle)
  set('.check-drop-sub', pack.check.dropSub)
  set('.check-hint', pack.check.hint)
  set('[data-check-tab="result"]', pack.check.tabs.result)
  set('[data-check-tab="files"]', pack.check.tabs.files)
  set('[data-check-tab="insights"]', pack.check.tabs.insights)
  set('#checkCloseResult', ui.close)
  set('#checkTabResult .check-batch-card.safe span', pack.check.safe)
  applyCleanPcTranslations()
  set('#checkTabResult .check-batch-card.medium span', pack.check.medium)
  set('#checkTabResult .check-batch-card.risk span', pack.check.risk)
  set('#checkTabResult .check-result-grid .check-metric:nth-child(1) span', currentLang === 'ar' ? '????? ???????' : currentLang === 'fr' ? 'Niveau de risque' : 'Risk score')
  set('#checkTabResult .check-result-grid .check-metric:nth-child(2) span', currentLang === 'ar' ? '?????? ????????' : currentLang === 'fr' ? 'Champs trouves' : 'Fields found')
  set('#checkTabResult .check-result-grid .check-metric:nth-child(3) span', currentLang === 'ar' ? '??? ?????' : currentLang === 'fr' ? 'Type du fichier' : 'File type')
  set('#checkTabResult .check-result-grid .check-metric:nth-child(4) span', currentLang === 'ar' ? '???? ???????' : currentLang === 'fr' ? 'Exemples de champs' : 'Sample fields')
  set('.check-files-title', currentLang === 'ar' ? '??????? ???? ????? ??????' : currentLang === 'fr' ? 'Fichiers a revoir' : 'Files to review')
  set('#checkTabInsights .check-insight-grid .check-metric:nth-child(1) span', currentLang === 'ar' ? '??????' : currentLang === 'fr' ? 'Resume' : 'Summary')
  set('#checkTabInsights .check-insight-grid .check-metric:nth-child(2) span', currentLang === 'ar' ? '????? ???????' : currentLang === 'fr' ? 'Zones de risque' : 'Risk areas')
  set('#checkTabInsights .check-insight-grid .check-metric:nth-child(3) span', currentLang === 'ar' ? '??????? ????????' : currentLang === 'fr' ? 'Probleme principal' : 'Primary issue')
  set('#checkTabInsights .check-insight-grid .check-metric:nth-child(4) span', currentLang === 'ar' ? '???????' : currentLang === 'fr' ? 'Notes' : 'Notes')
  const stepLabels = pack.workspace.steps
  document.querySelectorAll('.stepbar .step .step-l').forEach((el, idx) => {
    if (stepLabels[idx]) el.textContent = stepLabels[idx]
  })
  const fbtns = document.querySelectorAll('.action-wrap .fbtn')
  if (fbtns[0]) {
    fbtns[0].querySelector('.action-title').textContent = pack.workspace.selectFile
    fbtns[0].querySelector('.action-subtitle').textContent = pack.workspace.selectFileSub
  }
  if (fbtns[1]) {
    fbtns[1].querySelector('.action-title').textContent = pack.workspace.saveTo
    fbtns[1].querySelector('.action-subtitle').textContent = pack.workspace.saveToSub
  }
  if (fbtns[2]) {
    fbtns[2].querySelector('.action-title').textContent = pack.workspace.selectFolder
    fbtns[2].querySelector('.action-subtitle').textContent = pack.workspace.selectFolderSub
  }
  if (!state.outputDir && savePathEl) savePathEl.textContent = pack.workspace.saveToDefault

  const langSelect = document.getElementById('settingsLang')
  if (langSelect) {
    Array.from(langSelect.options).forEach((opt) => {
      const label = pack.settings.langOptions[opt.value]
      if (label) opt.textContent = label
    })
  }
  const sTabs = document.querySelectorAll('.s-tab')
  pack.settings.tabs.forEach((label, idx) => {
    if (sTabs[idx]) sTabs[idx].textContent = label
  })
  set('.s-title', pack.common.settings)
  set('#s-tab-profile .sec-label:nth-of-type(1)', currentLang === 'ar' ? '????? ??????' : currentLang === 'fr' ? 'Profil utilisateur' : 'User Profile')
  set('#s-tab-profile .sec-label:nth-of-type(2)', currentLang === 'ar' ? '?????? ??????' : currentLang === 'fr' ? 'Identifiant unique' : 'Unique ID')
  set('#s-tab-profile .avatar-overlay', currentLang === 'ar' ? '?????' : currentLang === 'fr' ? 'modifier' : 'change')
  set('#s-tab-profile .uuid-note', currentLang === 'ar' ? '??? ??????? ???? ??? ???? ??????. ??????? ???????? ??????? ?????? ????????? ??? ??? ??????.' : currentLang === 'fr' ? "Cet identifiant est permanent et ne peut pas etre modifie. Il sert a synchroniser et a lier les parametres a cet appareil." : 'This identifier is permanent and cannot be changed. Used for local sync and device-scoped settings.')
  set('#s-tab-general .sec-label', currentLang === 'ar' ? '???????' : currentLang === 'fr' ? 'Interface' : 'Interface')
  set('#s-tab-general .s-row:nth-of-type(1) .s-row-label', currentLang === 'ar' ? '?????' : currentLang === 'fr' ? 'Langue' : 'Language')
  set('#s-tab-general .s-row:nth-of-type(1) .s-row-desc', currentLang === 'ar' ? '??? ??? ???????' : currentLang === 'fr' ? "Langue d'affichage de l'application" : 'Application display language')
  set('#s-tab-general .s-row:nth-of-type(2) .s-row-label', currentLang === 'ar' ? '??? ????' : currentLang === 'fr' ? 'Police' : 'Font Family')
  set('#s-tab-general .s-row:nth-of-type(2) .s-row-desc', currentLang === 'ar' ? '?? ????? ???????' : currentLang === 'fr' ? "Police de l'interface" : 'UI text font')
  set('#s-tab-general .s-row:nth-of-type(3) .s-row-label', currentLang === 'ar' ? '??? ????' : currentLang === 'fr' ? 'Taille du texte' : 'Font Size')
  set('#s-tab-general .s-row:nth-of-type(3) .s-row-desc', currentLang === 'ar' ? '????? ??? ???? ???' : currentLang === 'fr' ? 'Ajuste uniquement la taille du texte' : 'Scale text size only')
  set('#s-tab-general .s-row:nth-of-type(4) .s-row-label', currentLang === 'ar' ? '????? ???????' : currentLang === 'fr' ? "Zoom de l'interface" : 'UI Zoom')
  set('#s-tab-general .s-row:nth-of-type(4) .s-row-desc', currentLang === 'ar' ? '????? ?? ????? ???? ???????' : currentLang === 'fr' ? "Zoom global de l'interface" : 'Zoom in/out the whole interface')
  set('#s-tab-notifications .sec-label:nth-of-type(1)', currentLang === 'ar' ? '?????????' : currentLang === 'fr' ? 'Alertes' : 'Alerts')
  set('#s-tab-notifications .sec-label:nth-of-type(2)', currentLang === 'ar' ? '??? ?????????' : currentLang === 'fr' ? 'Son des notifications' : 'Notification Sound')
  set('#s-tab-notifications .s-row:nth-of-type(1) .s-row-label', currentLang === 'ar' ? '??????? ????????' : currentLang === 'fr' ? 'Notifications de traitement' : 'Processing Notifications')
  set('#s-tab-notifications .s-row:nth-of-type(1) .s-row-desc', currentLang === 'ar' ? '????? ??? ?????? ??????' : currentLang === 'fr' ? 'Alerte a la fin de la tache' : 'Alert when task completes')
  set('#s-tab-notifications .s-row:nth-of-type(2) .s-row-label', currentLang === 'ar' ? '????? ???????' : currentLang === 'fr' ? "Messages d'erreur" : 'Error Messages')
  set('#s-tab-notifications .s-row:nth-of-type(2) .s-row-desc', currentLang === 'ar' ? '????? ????? ??? ???? ???' : currentLang === 'fr' ? "Afficher une alerte en cas d'erreur" : 'Show popup on errors')
  set('#s-tab-notifications .s-row:nth-of-type(3) .s-row-label', currentLang === 'ar' ? '????? ?????????' : currentLang === 'fr' ? 'Sons des notifications' : 'Sound Notifications')
  set('#s-tab-notifications .s-row:nth-of-type(3) .s-row-desc', currentLang === 'ar' ? '????? ??? ??? ??????? ??????' : currentLang === 'fr' ? 'Jouer un son pour les evenements' : 'Play sound on events')
  set('#s-tab-notifications .s-row:nth-of-type(4) .s-row-label', currentLang === 'ar' ? '??????? ??????' : currentLang === 'fr' ? 'Notifications Windows' : 'Windows Notifications')
  set('#s-tab-notifications .s-row:nth-of-type(5) .s-row-label', currentLang === 'ar' ? '????? ??? ???????' : currentLang === 'fr' ? 'Volume des notifications' : 'Notification Volume')
  set('#s-tab-notifications .s-row:nth-of-type(5) .s-row-desc', currentLang === 'ar' ? '?????? ?? ????? ??? ???????' : currentLang === 'fr' ? 'Regler le volume des alertes' : 'Control notification sound level')
  set('#btnRequestNotifPermission', currentLang === 'ar' ? '?????' : currentLang === 'fr' ? 'Activer' : 'Enable')
  set('#s-tab-theme .sec-label:nth-of-type(1)', currentLang === 'ar' ? '??? ???????' : currentLang === 'fr' ? 'Mode couleur' : 'Color Mode')
  set('#s-tab-theme .sec-label:nth-of-type(2)', currentLang === 'ar' ? '??? ???????' : currentLang === 'fr' ? 'Couleur accent' : 'Accent Color')
  set('#s-tab-theme .sec-label:nth-of-type(3)', currentLang === 'ar' ? '????? ?????' : currentLang === 'fr' ? 'Couleurs personnalisees' : 'Custom Colors')
  set('#s-tab-theme .s-row:nth-of-type(1) .s-row-label', currentLang === 'ar' ? '??? ???????' : currentLang === 'fr' ? "Mode de l'application" : 'App Mode')
  set('#s-tab-theme .s-row:nth-of-type(1) .s-row-desc', currentLang === 'ar' ? '???? ??????? ????? ???????' : currentLang === 'fr' ? "Scheme global de l'application" : 'App-wide color scheme')
  set('#s-tab-theme .s-row:nth-of-type(2) .s-row-label', currentLang === 'ar' ? '??????? ?????' : currentLang === 'fr' ? 'Reinitialiser le theme' : 'Restart Theme')
  set('#s-tab-theme .s-row:nth-of-type(2) .s-row-desc', currentLang === 'ar' ? '????? ????? ????? ??? ????? ?????????' : currentLang === 'fr' ? 'Remettre les couleurs par defaut' : 'Reset all theme colors to default')
  set('#btnResetTheme', currentLang === 'ar' ? '?????' : currentLang === 'fr' ? 'Reinitialiser' : 'Reset')
  set('#s-tab-theme .s-row:nth-of-type(3) .s-row-label', currentLang === 'ar' ? '????? ???????' : currentLang === 'fr' ? "Arriere-plan de l'application" : 'App Background')
  set('#s-tab-theme .s-row:nth-of-type(3) .s-row-desc', currentLang === 'ar' ? '??? ??????? ??????? ??? ???????' : currentLang === 'fr' ? 'Couleur de fond principale' : 'Main bg color on all screens')
  set('#s-tab-theme .s-row:nth-of-type(4) .s-row-label', currentLang === 'ar' ? '??? ?????' : currentLang === 'fr' ? 'Couleur de surface' : 'Surface Color')
  set('#s-tab-theme .s-row:nth-of-type(4) .s-row-desc', currentLang === 'ar' ? '???????? ???????? ??????? ???????' : currentLang === 'fr' ? 'Cartes, panneaux et barre laterale' : 'Cards, panels, sidebar')
  set('#s-tab-advanced .sec-label:nth-of-type(1)', currentLang === 'ar' ? '?????????' : currentLang === 'fr' ? 'Mises a jour' : 'Updates')
  set('#s-tab-advanced .sec-label:nth-of-type(2)', currentLang === 'ar' ? '??????' : currentLang === 'fr' ? 'Performance' : 'Performance')
  set('#s-tab-advanced .sec-label:nth-of-type(3)', currentLang === 'ar' ? '????????' : currentLang === 'fr' ? 'Confidentialite' : 'Privacy')
  set('#s-tab-advanced .sec-label:nth-of-type(4)', currentLang === 'ar' ? '????????' : currentLang === 'fr' ? 'Donnees' : 'Data')
  set('#s-tab-advanced .s-row:nth-of-type(1) .s-row-label', currentLang === 'ar' ? '??????? ????????' : currentLang === 'fr' ? 'Mise a jour automatique' : 'Auto Update')
  set('#s-tab-advanced .s-row:nth-of-type(1) .s-row-desc', currentLang === 'ar' ? '????? ????????? ???????? ????????' : currentLang === 'fr' ? 'Telecharger et installer automatiquement' : 'Download and install updates automatically')
  set('#s-tab-advanced .s-row:nth-of-type(2) .s-row-label', currentLang === 'ar' ? '?????? ?? ?????????' : currentLang === 'fr' ? 'Verifier les mises a jour' : 'Check for Updates')
  set('#s-tab-advanced .s-row:nth-of-type(3) .s-row-label', currentLang === 'ar' ? '????? ??????' : currentLang === 'fr' ? 'Acceleration materielle' : 'Hardware Acceleration')
  set('#s-tab-advanced .s-row:nth-of-type(3) .s-row-desc', currentLang === 'ar' ? '??????? ??????? ??????? ????? ????' : currentLang === 'fr' ? 'Utiliser le GPU pour accelerer' : 'Use GPU for faster processing')
  set('#s-tab-advanced .s-row:nth-of-type(4) .s-row-label', currentLang === 'ar' ? '???? ??? ??????' : currentLang === 'fr' ? 'Nombre maximal de threads' : 'Max Threads')
  set('#s-tab-advanced .s-row:nth-of-type(4) .s-row-desc', currentLang === 'ar' ? '????? ???????? ?????????' : currentLang === 'fr' ? 'Workers de traitement parallele' : 'Parallel processing workers')
  set('#s-tab-advanced .s-row:nth-of-type(5) .s-row-label', currentLang === 'ar' ? '????? ?????? ??????? ??????' : currentLang === 'fr' ? "Envoyer des donnees d'utilisation anonymes" : 'Send Anonymous Usage Data')
  set('#s-tab-advanced .s-row:nth-of-type(5) .s-row-desc', currentLang === 'ar' ? '???? ?? ????? Metaretry' : currentLang === 'fr' ? 'Aider a ameliorer Metaretry' : 'Help improve Metaretry')
  set('#s-tab-advanced .s-row:nth-of-type(6) .s-row-label', currentLang === 'ar' ? '?????? ????????' : currentLang === 'fr' ? 'Rapports de crash' : 'Crash Reports')
  set('#s-tab-advanced .s-row:nth-of-type(6) .s-row-desc', currentLang === 'ar' ? '????? ????? ??????? ????????' : currentLang === 'fr' ? 'Envoyer automatiquement les logs de crash' : 'Auto-send error logs on crash')
  set('#s-tab-advanced .s-row:nth-of-type(7) .s-row-label', currentLang === 'ar' ? '????? ?????????' : currentLang === 'fr' ? 'Exporter les parametres' : 'Export Settings')
  set('#s-tab-advanced .s-row:nth-of-type(7) .s-row-desc', currentLang === 'ar' ? '??? ???? JSON ????????' : currentLang === 'fr' ? 'Sauvegarder une copie JSON' : 'Save config as JSON backup')
  set('#btnExportSettings', currentLang === 'ar' ? '?????' : currentLang === 'fr' ? 'Exporter' : 'Export')
  set('#s-tab-advanced .s-row:nth-of-type(8) .s-row-label', currentLang === 'ar' ? '????? ???????????' : currentLang === 'fr' ? 'Reinitialiser les valeurs' : 'Reset Defaults')
  set('#s-tab-advanced .s-row:nth-of-type(8) .s-row-desc', currentLang === 'ar' ? '??????? ????? ?????? ????? ???????? ???????' : currentLang === 'fr' ? "Restaurer le theme, le zoom et les reglages de l'interface" : 'Restore theme, zoom, font, and UI settings')
  set('#btnResetDefaults', currentLang === 'ar' ? '?????' : currentLang === 'fr' ? 'Reinitialiser' : 'Reset')
  set('#btnCheckUpdate', currentLang === 'ar' ? '???? ????' : currentLang === 'fr' ? 'Verifier' : 'Check Now')
  set('#settingsCancel', ui.cancel)
  set('#settingsSave', ui.saveChanges)
  set('#dlgDiscard', ui.discard)
  set('#dlgSave', ui.saveChanges)
  set('#unsavedHint', currentLang === 'ar' ? '???? ??????? ??? ??????' : currentLang === 'fr' ? 'Modifications non enregistrees' : 'Unsaved changes')
  set('#compressSettingsTitle', currentLang === 'ar' ? '??????? ?????' : currentLang === 'fr' ? 'Parametres de compression' : 'Compression Settings')
  set('#compressSettingsSubtitle', currentLang === 'ar' ? '// ??? ??????? ??? ?????? ??????' : currentLang === 'fr' ? '// regler l’equilibre entre qualite et taille' : '// tune output quality and size balance')
  set('#compressSettingsCancel', ui.cancel)
  set('#compressSettingsApply', currentLang === 'ar' ? '????? ?????????' : currentLang === 'fr' ? 'Appliquer' : 'Apply Settings')
  set('#convertSettingsTitle', currentLang === 'ar' ? '??????? ???????' : currentLang === 'fr' ? 'Parametres de conversion' : 'Convert Settings')
  set('#convertSettingsSubtitle', currentLang === 'ar' ? '// ????? ?????? ?????? ????????' : currentLang === 'fr' ? '// optimiser qualite, taille et compatibilite' : '// optimize quality, size, and compatibility')
  set('#convertSettingsCancel', ui.cancel)
  set('#convertSettingsApply', currentLang === 'ar' ? '????? ?????????' : currentLang === 'fr' ? 'Appliquer' : 'Apply Settings')
  set('#cleanSettingsOverlay .tool-settings-title', currentLang === 'ar' ? '??????? ????? ???????? ???????' : currentLang === 'fr' ? 'Parametres de nettoyage metadata' : 'Clean Metadata Settings')
  set('#cleanSettingsOverlay .tool-settings-subtitle', currentLang === 'ar' ? '// ??? ???? ????? ???????? ???????' : currentLang === 'fr' ? '// configurer le comportement de suppression metadata' : '// configure metadata stripping behavior')
  set('#checkSettingsTitle', currentLang === 'fr' ? 'Parametres Check Metadata' : 'Check Metadata Settings')
  set('#checkSettingsSubtitle', currentLang === 'fr' ? '// regler la precision et le rapport du scan' : '// tune scan strictness and report behavior')
  set('#checkSettingsCancel', ui.cancel)
  set('#checkSettingsApply', currentLang === 'fr' ? 'Appliquer' : 'Apply Settings')
  set('#checkSettingsNote', currentLang === 'fr'
    ? 'Le scan profond verifie EXIF, XMP, IPTC, GPS, document, logiciel et identifiants appareil. Le mode strict signale plus de champs mineurs.'
    : 'Deep scan checks EXIF, XMP, IPTC, GPS, document, software, and device identifiers. Strict mode is more sensitive and may flag minor fields for review.')
  set('#cleanSettingsCancel', ui.cancel)
  set('#cleanSettingsApply', currentLang === 'ar' ? '????? ?????????' : currentLang === 'fr' ? 'Appliquer' : 'Apply Settings')
  set('#cleanSettingsOverlay .tool-settings-group:nth-of-type(1) .tool-settings-label', currentLang === 'ar' ? '??? ???????' : currentLang === 'fr' ? 'Mode de nettoyage' : 'Clean Mode')
  set('#cleanModeGroup .preset-btn[data-mode="quick"]', currentLang === 'ar' ? '????' : currentLang === 'fr' ? 'Rapide' : 'Quick')
  set('#cleanModeGroup .preset-btn[data-mode="deep"]', currentLang === 'ar' ? '????' : currentLang === 'fr' ? 'Profond' : 'Deep')
  set('#cleanSettingsOverlay .tool-settings-group:nth-of-type(2) .tool-settings-label', currentLang === 'ar' ? '?????? ???????? ???????' : currentLang === 'fr' ? 'Familles de metadonnees' : 'Metadata Families')
  set('#cleanFamilyTabs .clean-family-tab[data-family="document"]', currentLang === 'ar' ? '???????' : currentLang === 'fr' ? 'Document' : 'Document')
  set('#cleanFamilyTabs .clean-family-tab[data-family="exif"]', 'Exif')
  set('#cleanFamilyTabs .clean-family-tab[data-family="gps"]', 'GPS')
  set('#cleanFamilyTabs .clean-family-tab[data-family="iptc"]', 'IPTC')
  set('#cleanFamilyTabs .clean-family-tab[data-family="xmp"]', 'XMP')
  set('#cleanSettingsOverlay .tool-settings-group:nth-of-type(5) .tool-settings-label', currentLang === 'ar' ? '????? TikTok' : currentLang === 'fr' ? 'Renforcement TikTok' : 'TikTok Hardening')
  set('#cleanSettingsOverlay .tool-settings-group:nth-of-type(7) .tool-settings-label', currentLang === 'ar' ? '?? ???? ????? ??????' : currentLang === 'fr' ? 'Ce que Cleaner supprime' : 'What Cleaner Removes')
  set('#cleanUnsavedOverlay .tool-unsaved-title', currentLang === 'ar' ? '??????? ????? ??? ??????' : currentLang === 'fr' ? 'Parametres de nettoyage non enregistres' : 'Unsaved Clean Settings')
  set('#cleanUnsavedOverlay .tool-unsaved-text', currentLang === 'ar' ? '??? ???? ??????? ???????. ?????? ??? ?????? ?? ????? ??????? ???????.' : currentLang === 'fr' ? 'Vous avez modifie les reglages de nettoyage. Enregistrez-les avant de quitter ou ignorez le brouillon.' : 'You changed clean settings. Save them before leaving, or discard the draft.')
  set('#cleanUnsavedDiscard', ui.discard)
  set('#cleanUnsavedSave', currentLang === 'ar' ? '???' : currentLang === 'fr' ? 'Enregistrer' : 'Save')
  set('#convertUnsavedOverlay .tool-unsaved-title', currentLang === 'ar' ? '??????? ????? ??? ??????' : currentLang === 'fr' ? 'Parametres de conversion non enregistres' : 'Unsaved Convert Settings')
  set('#convertUnsavedOverlay .tool-unsaved-text', currentLang === 'ar' ? '??? ???? ??????? ???????. ?????? ??? ?????? ?? ????? ??????? ???????.' : currentLang === 'fr' ? 'Vous avez modifie les reglages de conversion. Enregistrez-les avant de quitter ou ignorez le brouillon.' : 'You changed convert settings. Save them before leaving, or discard the draft.')
  set('#convertUnsavedDiscard', ui.discard)
  set('#convertUnsavedSave', currentLang === 'ar' ? '???' : currentLang === 'fr' ? 'Enregistrer' : 'Save')
  set('#convertFormatRequiredOverlay .tool-unsaved-title', currentLang === 'fr' ? 'Choisir le format de sortie' : 'Select Output Format')
  set('#convertFormatRequiredOverlay .tool-unsaved-text', currentLang === 'fr' ? 'Vous n’avez pas encore choisi le format audio. Ouvrez les parametres de conversion et choisissez le format avant de lancer.' : 'You did not choose the audio format yet. Open Convert Settings and select the format you want before running.')
  set('#convertFormatRequiredCancel', ui.cancel)
  set('#convertFormatRequiredOpen', currentLang === 'fr' ? 'Ouvrir Convert Settings' : 'Go to Convert Settings')
  set('#compressUnsavedOverlay .tool-unsaved-title', currentLang === 'ar' ? '??????? ??? ??? ??????' : currentLang === 'fr' ? 'Parametres de compression non enregistres' : 'Unsaved Compression Settings')
  set('#compressUnsavedOverlay .tool-unsaved-text', currentLang === 'ar' ? '??? ???? ??????? ?????. ?????? ??? ?????? ?? ????? ??????? ???????.' : currentLang === 'fr' ? 'Vous avez modifie les reglages de compression. Enregistrez-les avant de quitter ou ignorez le brouillon.' : 'You changed compression settings. Save them before leaving, or discard the draft.')
  set('#compressUnsavedDiscard', ui.discard)
  set('#compressUnsavedSave', currentLang === 'ar' ? '???' : currentLang === 'fr' ? 'Enregistrer' : 'Save')
  const placeholders = [
    ['#settingsUsername', currentLang === 'ar' ? '??? ????????' : currentLang === 'fr' ? "Nom d'utilisateur" : 'Username'],
    ['#settingsDisplayName', currentLang === 'ar' ? '????? ?????? (???????)' : currentLang === 'fr' ? 'Nom affiche (optionnel)' : 'Display name (optional)']
  ]
  placeholders.forEach(([selector, text]) => {
    const el = document.querySelector(selector)
    if (el) el.setAttribute('placeholder', text)
  })
  // Keep sidebar sub-item dots consistent after translations update text nodes.
  ensureSubDots()
}

function shouldShowLanguagePrompt() {
  try {
    return localStorage.getItem(LANGUAGE_PROMPT_KEY) !== '1'
  } catch {
    return true
  }
}

function openLanguagePrompt() {
  if (!languageOverlay) return
  updateLanguagePromptUi()
  languageOverlay.classList.add('open')
}

function closeLanguagePrompt() {
  if (!languageOverlay) return
  languageOverlay.classList.remove('open')
}

function setAppLanguage(lang, { persist = true } = {}) {
  currentLang = ['en', 'fr'].includes(lang) ? lang : 'en'
  const nextFont = currentLang === 'fr'
    ? "'Geist', 'Outfit', 'Segoe UI', sans-serif"
    : "'Outfit', 'Segoe UI', sans-serif"
  if (persist) {
    writeAppSettings({ lang: currentLang, fontFamily: currentLang === 'fr' ? 'Geist' : 'Outfit' })
    try {
      localStorage.setItem(LANGUAGE_PROMPT_KEY, '1')
    } catch { }
  }
  document.body.style.fontFamily = nextFont
  applyStaticTranslations()
  if (onboardingOverlay?.classList.contains('open')) renderOnboardingStep(onboardingIndex)
  updateCategoryUI(state.activeCategory, document.querySelector('.sub-btn.active')?.textContent.replace('-', '').trim() || null)
}

window.setAppLanguage = setAppLanguage

function ensureSubDots() {
  document.querySelectorAll('.sub-item').forEach((item) => {
    let dot = item.querySelector('.sub-dot')
    if (!dot) {
      dot = document.createElement('span')
      dot.className = 'sub-dot'
      item.insertBefore(dot, item.firstChild)
    }
  })
}

function openSubItems(panelId) {
  const panel = document.getElementById(panelId)
  if (!panel) return
  panel.classList.add('open')
  panel.classList.remove('sub-animate')
  void panel.offsetWidth
  panel.classList.add('sub-animate')
  panel.querySelectorAll('.sub-item').forEach((item, i) => {
    item.style.setProperty('--stagger', `${i * 55}ms`)
    item.classList.remove('sub-item-visible')
    void item.offsetWidth
    item.classList.add('sub-item-visible')
  })
}

function closeSubItems(panelId) {
  const panel = document.getElementById(panelId)
  if (!panel) return
  panel.classList.remove('open')
  panel.querySelectorAll('.sub-item').forEach((item) => {
    item.classList.remove('sub-item-visible')
  })
}

function bindNavRipple() {
  document.querySelectorAll('.nav-item').forEach((item) => {
    item.addEventListener('mousemove', (e) => {
      const r = item.getBoundingClientRect()
      item.style.setProperty('--rx', `${((e.clientX - r.left) / r.width) * 100}%`)
      item.style.setProperty('--ry', `${((e.clientY - r.top) / r.height) * 100}%`)
    })
  })
}

function getFileExt(filePath) {
  const value = String(filePath || '').toLowerCase()
  const dot = value.lastIndexOf('.')
  return dot >= 0 ? value.slice(dot) : ''
}

function getInputKind(filePath) {
  const ext = getFileExt(filePath)
  if (VIDEO_EXTS.has(ext)) return 'video'
  if (AUDIO_EXTS.has(ext)) return 'audio'
  if (IMAGE_EXTS.has(ext)) return 'image'
  if (PDF_EXTS.has(ext)) return 'pdf'
  return 'file'
}

function baseName(filePath) {
  const p = String(filePath || '')
  const idx = Math.max(p.lastIndexOf('\\'), p.lastIndexOf('/'))
  return idx >= 0 ? p.slice(idx + 1) : p
}

function formatBytes(bytes) {
  const value = Number(bytes || 0)
  if (!Number.isFinite(value) || value <= 0) return '0 B'
  const units = ['B', 'KB', 'MB', 'GB']
  let size = value
  let unit = 0
  while (size >= 1024 && unit < units.length - 1) {
    size /= 1024
    unit += 1
  }
  const decimals = unit === 0 ? 0 : size >= 10 ? 1 : 2
  return `${size.toFixed(decimals)} ${units[unit]}`
}

function setStatus(status) {
  if (!statusPill) return
  const ui = getUiCopy(currentLang)
  statusPill.classList.remove('is-running', 'is-error')
  statusPill.classList.toggle('is-clickable', status === 'background')
  if (status === 'processing') {
    statusPill.textContent = ui.processing
    statusPill.classList.add('is-running')
    return
  }
  if (status === 'background') {
    statusPill.textContent = ui.background
    statusPill.classList.add('is-running')
    return
  }
  if (status === 'error') {
    statusPill.textContent = ui.error
    statusPill.classList.add('is-error')
    return
  }
  statusPill.textContent = ui.ready
}

function persistOutputDir(dirPath) {
  try {
    if (dirPath) localStorage.setItem(OUTPUT_DIR_KEY, dirPath)
    else localStorage.removeItem(OUTPUT_DIR_KEY)
  } catch { }
}

function loadOutputDir() {
  try {
    return localStorage.getItem(OUTPUT_DIR_KEY) || ''
  } catch {
    return ''
  }
}

function saveCompressionSettings() {
  try {
    localStorage.setItem(COMPRESS_SETTINGS_KEY, JSON.stringify(state.compressionSettings))
  } catch { }
}

function loadCompressionSettings() {
  try {
    const raw = localStorage.getItem(COMPRESS_SETTINGS_KEY)
    if (!raw) return JSON.parse(JSON.stringify(DEFAULT_COMPRESSION_SETTINGS))
    const parsed = JSON.parse(raw)
    return {
      image: { ...DEFAULT_COMPRESSION_SETTINGS.image, ...(parsed.image || {}) },
      pdf: { ...DEFAULT_COMPRESSION_SETTINGS.pdf, ...(parsed.pdf || {}) },
      video: { ...DEFAULT_COMPRESSION_SETTINGS.video, ...(parsed.video || {}) }
    }
  } catch {
    return JSON.parse(JSON.stringify(DEFAULT_COMPRESSION_SETTINGS))
  }
}

function saveConvertSettings() {
  try {
    localStorage.setItem(CONVERT_SETTINGS_KEY, JSON.stringify(state.convertSettings))
  } catch { }
}

function loadConvertSettings() {
  try {
    const raw = localStorage.getItem(CONVERT_SETTINGS_KEY)
    if (!raw) return JSON.parse(JSON.stringify(DEFAULT_CONVERT_SETTINGS))
    const parsed = JSON.parse(raw)
    return {
      mp3: { ...DEFAULT_CONVERT_SETTINGS.mp3, ...(parsed.mp3 || {}), outputFormat: 'empty' },
      mp4: { ...DEFAULT_CONVERT_SETTINGS.mp4, ...(parsed.mp4 || {}), outputFormat: 'empty' },
      image: { ...DEFAULT_CONVERT_SETTINGS.image, ...(parsed.image || {}), outputFormat: 'empty' }
    }
  } catch {
    return JSON.parse(JSON.stringify(DEFAULT_CONVERT_SETTINGS))
  }
}

function getDeviceUuid() {
  let uuid = localStorage.getItem('metaretry_uuid')
  if (!uuid) {
    uuid = (window.crypto && crypto.randomUUID)
      ? crypto.randomUUID()
      : `metaretry-${Date.now()}-${Math.random().toString(16).slice(2, 10)}`
    localStorage.setItem('metaretry_uuid', uuid)
  }
  return uuid
}

function loadNotificationSettings() {
  try {
    const raw = localStorage.getItem(`${SETTINGS_KEY_PREFIX}${getDeviceUuid()}`)
    const parsed = raw ? JSON.parse(raw) : {}
    return {
      notifProcessing: parsed.notifProcessing !== false,
      notifErrors: parsed.notifErrors !== false,
      notifSound: parsed.notifSound !== false,
      notifVolume: Number(parsed.notifVolume ?? 70),
      selectedSound: parsed.selectedSound || 'pulse'
    }
  } catch {
    return {
      notifProcessing: true,
      notifErrors: true,
      notifSound: true,
      notifVolume: 70,
      selectedSound: 'pulse'
    }
  }
}

function renderOnboardingStep(index) {
  const step = ONBOARDING_STEPS[index]
  if (!step || !onboardingOverlay) return
  const ui = getUiCopy(currentLang)
  onboardingTitleEl.textContent = step.title
  onboardingCountEl.textContent = `${index + 1} / ${ONBOARDING_STEPS.length}`
  onboardingIconEl.textContent = step.icon
  onboardingStepTitleEl.textContent = step.stepTitle
  onboardingStepDescEl.textContent = step.desc
  onboardingHintEl.textContent = step.hint
  onboardingProgressEl.style.width = `${((index + 1) / ONBOARDING_STEPS.length) * 100}%`
  onboardingNextBtn.textContent = index === ONBOARDING_STEPS.length - 1 ? ui.start : ui.next
  onboardingPointsEl.innerHTML = ''
  step.points.forEach((point) => {
    const el = document.createElement('div')
    el.className = 'onboarding-point'
    el.textContent = point
    onboardingPointsEl.appendChild(el)
  })
}

function openOnboarding() {
  if (!onboardingOverlay) return
  onboardingIndex = 0
  renderOnboardingStep(onboardingIndex)
  onboardingOverlay.classList.add('open')
}

function closeOnboarding() {
  if (!onboardingOverlay) return
  onboardingOverlay.classList.remove('open')
  try {
    localStorage.setItem(ONBOARDING_KEY, '1')
  } catch { }
}

function playOnboardingBurst() {
  if (!onboardingBurst) return
  onboardingBurst.innerHTML = ''
  const colors = ['#6C63FF', '#8B85FF', '#22c55e', '#f59e0b', '#ffffff']
  const width = window.innerWidth || 1280
  const height = window.innerHeight || 800
  for (let i = 0; i < 60; i += 1) {
    const piece = document.createElement('span')
    piece.className = `burst-piece${i % 3 === 0 ? ' alt' : ''}`
    const dx = Math.round((Math.random() * width) - (width / 2))
    const dy = Math.round((Math.random() * height * -0.9) + (Math.random() * height * 0.45))
    const rot = Math.round((Math.random() * 960) - 480)
    piece.style.setProperty('--dx', `${dx}px`)
    piece.style.setProperty('--dy', `${dy}px`)
    piece.style.setProperty('--rot', `${rot}deg`)
    piece.style.background = colors[i % colors.length]
    piece.style.animationDelay = `${Math.random() * 0.08}s`
    onboardingBurst.appendChild(piece)
  }
  setTimeout(() => {
    onboardingBurst.innerHTML = ''
  }, 1300)
}

function shouldShowOnboarding() {
  try {
    return localStorage.getItem(ONBOARDING_KEY) !== '1'
  } catch {
    return true
  }
}

function playNotificationSound(soundName, volumePercent) {
  try {
    if (!soundName || soundName === 'silent') return
    const Ctx = window.AudioContext || window.webkitAudioContext
    if (!Ctx) return
    const ctx = new Ctx()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain)
    gain.connect(ctx.destination)

    const sounds = {
      pulse: { type: 'sine', freq: 880, duration: 0.3 },
      chime: { type: 'triangle', freq: 660, duration: 0.5 },
      alert: { type: 'square', freq: 440, duration: 0.26 },
      done: { type: 'sine', freq: 523, duration: 0.4 }
    }
    const s = sounds[soundName] || sounds.pulse
    const volume = Math.max(0, Math.min(1, Number(volumePercent || 70) / 100))
    osc.type = s.type
    osc.frequency.setValueAtTime(s.freq, ctx.currentTime)
    gain.gain.setValueAtTime(volume, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + s.duration)
    osc.start(ctx.currentTime)
    osc.stop(ctx.currentTime + s.duration)
  } catch { }
}

function showDesktopNotification(title, body) {
  try {
    if (!('Notification' in window)) return false
    if (Notification.permission !== 'granted') return false
    const notification = new Notification(title, {
      body,
      silent: true
    })
    notification.onclick = () => {
      try { window.focus() } catch { }
    }
    return true
  } catch {
    return false
  }
}

function notifyProcessResult(kind, detail = '') {
  if (state.resultNotified) return
  const settings = loadNotificationSettings()
  const isError = kind === 'error'

  if ((!isError && !settings.notifProcessing) || (isError && !settings.notifErrors)) {
    state.resultNotified = true
    return
  }

  const operation = getCurrentOperationTitle()
  const title = isError ? `Metaretry - ${operation} failed` : `Metaretry - ${operation} complete`
  const body = isError
    ? (detail || 'The process stopped with an error.')
    : `${Math.max(1, state.completedFiles || state.totalFiles || 1)} file(s) processed successfully.`

  const shown = showDesktopNotification(title, body)
  if (!shown && 'Notification' in window && Notification.permission !== 'granted') {
    appendLog('Desktop notifications are disabled. Enable them in Settings > Notifications.', 'warn')
  }

  if (settings.notifSound) {
    const sound = isError
      ? (settings.selectedSound === 'silent' ? 'silent' : 'alert')
      : settings.selectedSound
    playNotificationSound(sound, settings.notifVolume)
  }

  state.resultNotified = true
}

function getCompressionTypeLabel(type = state.compressionType) {
  const labels = {
    image: 'Compress Image',
    pdf: 'Compress PDF',
    video: 'Compress Videos'
  }
  return labels[type] || 'Compress Image'
}

function getCurrentOperationTitle() {
  if (state.activeCategory === 'convert') {
    if (state.compressMode === 'image') return 'Convert Image'
    return state.compressMode === 'mp4' ? 'Convert mp4' : 'Convert mp3'
  }
  if (state.activeCategory === 'compress') {
    return getCompressionTypeLabel()
  }
  if (state.activeCategory === 'resize') {
    return state.activeSub === 'resize-video'
      ? getLangPack(currentLang).sidebar.resizeVideo
      : getLangPack(currentLang).sidebar.resizeImage
  }
  return 'Processing Task'
}

function getCompressionAcceptKind() {
  switch (state.compressionType) {
    case 'image': return 'image'
    case 'pdf': return 'pdf'
    case 'video': return 'video'
    case 'file':
    default: return 'file'
  }
}

function getSupportedKind(filePath) {
  const ext = getFileExt(filePath)
  if (VIDEO_EXTS.has(ext)) return 'video'
  if (AUDIO_EXTS.has(ext)) return 'audio'
  if (IMAGE_EXTS.has(ext)) return 'image'
  if (PDF_EXTS.has(ext)) return 'pdf'
  return 'file'
}

function isValidForCurrentTool(filePath) {
  const kind = getSupportedKind(filePath)
  if (state.activeCategory === 'cleaner') {
    if (state.activeSub === 'check-metadata') return true
    return kind === 'video' || kind === 'audio' || kind === 'image' || kind === 'pdf'
  }
  if (state.activeCategory === 'convert') {
    if (state.compressMode === 'image') return kind === 'image'
    if (state.compressMode === 'mp4') return kind === 'video'
    return kind === 'video' || kind === 'audio'
  }
  if (state.activeCategory === 'compress') {
    if (state.compressionType === 'image') return kind === 'image'
    if (state.compressionType === 'pdf') return kind === 'pdf'
    if (state.compressionType === 'video') return kind === 'video'
    return false
  }
  if (state.activeCategory === 'resize') {
    if (state.activeSub === 'resize-video') return kind === 'video'
    return kind === 'image'
  }
  return false
}

function getCompressionSettingsForCurrentType() {
  const source = compressionSettingsDraft || state.compressionSettings
  return source[state.compressionType]
}

function getMp4CrfForQuality(quality) {
  if (quality === 'high') return 18
  if (quality === 'small') return 28
  return 23
}

function sanitizeAudioOutputFormat(value) {
  const format = String(value || 'empty').toLowerCase()
  return AUDIO_OUTPUT_FORMATS.has(format) ? format : 'empty'
}

function sanitizeVideoOutputFormat(value) {
  const format = String(value || 'empty').toLowerCase()
  return VIDEO_OUTPUT_FORMATS.has(format) ? format : 'empty'
}

function sanitizeImageOutputFormat(value) {
  const format = String(value || 'empty').toLowerCase()
  return IMAGE_OUTPUT_FORMATS.has(format) ? format : 'empty'
}

function getAudioOutputFormatLabel(format) {
  const labels = {
    mp3: 'MP3',
    wav: 'WAV',
    m4a: 'M4A',
    m4r: 'iPhone ringtone (M4R)',
    flac: 'FLAC',
    ogg: 'OGG',
    mp2: 'MP2',
    amr: 'AMR'
  }
  return labels[sanitizeAudioOutputFormat(format)] || 'Empty'
}

function getSelectedAudioOutputFormat() {
  const source = convertSettingsDraft || state.convertSettings
  return sanitizeAudioOutputFormat(source?.mp3?.outputFormat)
}

function getSelectedVideoOutputFormat() {
  const source = convertSettingsDraft || state.convertSettings
  return sanitizeVideoOutputFormat(source?.mp4?.outputFormat)
}

function getSelectedImageOutputFormat() {
  const source = convertSettingsDraft || state.convertSettings
  return sanitizeImageOutputFormat(source?.image?.outputFormat)
}

function getOptionBaseLabel(option) {
  return option?.dataset?.label || String(option?.textContent || '').replace(/\s+-\s+not available.*$/i, '')
}

function closeAllCustomSelects(except = null) {
  customSelectMap.forEach((ui) => {
    if (ui?.root && ui.root !== except) ui.root.classList.remove('open')
  })
}

function renderCustomSelect(select) {
  const ui = customSelectMap.get(select)
  if (!ui) return
  const selected = select.options[select.selectedIndex] || select.options[0]
  ui.value.textContent = getOptionBaseLabel(selected)
  ui.menu.innerHTML = ''

  Array.from(select.options).forEach((option) => {
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = 'custom-select-option'
    btn.textContent = getOptionBaseLabel(option)
    btn.classList.toggle('active', option.value === select.value)
    btn.classList.toggle('disabled', option.disabled)
    btn.disabled = option.disabled
    btn.addEventListener('click', () => {
      if (option.disabled) return
      select.value = option.value
      select.dispatchEvent(new Event('change', { bubbles: true }))
      ui.root.classList.remove('open')
      renderCustomSelect(select)
    })
    ui.menu.appendChild(btn)
  })
}

function enhanceCustomSelect(select) {
  if (!select || customSelectMap.has(select)) return
  select.classList.add('native-select-hidden')
  const root = document.createElement('div')
  root.className = 'custom-select'
  root.innerHTML = `
    <button class="custom-select-trigger" type="button">
      <span class="custom-select-value"></span>
      <span class="custom-select-arrow"></span>
    </button>
    <div class="custom-select-menu"></div>
  `
  select.insertAdjacentElement('afterend', root)
  const trigger = root.querySelector('.custom-select-trigger')
  const value = root.querySelector('.custom-select-value')
  const menu = root.querySelector('.custom-select-menu')
  customSelectMap.set(select, { root, value, menu })
  trigger.addEventListener('click', (event) => {
    event.stopPropagation()
    const willOpen = !root.classList.contains('open')
    closeAllCustomSelects(root)
    root.classList.toggle('open', willOpen)
  })
  select.addEventListener('change', () => renderCustomSelect(select))
  renderCustomSelect(select)
}

function isAudioOutputFormatAvailable(format) {
  const safe = sanitizeAudioOutputFormat(format)
  if (safe === 'empty') return true
  if (!convertCapabilities?.formats) return true
  return convertCapabilities.formats[safe] !== false
}

function isVideoOutputFormatAvailable(format) {
  const safe = sanitizeVideoOutputFormat(format)
  if (safe === 'empty') return true
  if (!convertCapabilities?.formats) return true
  return convertCapabilities.formats[safe] !== false
}

function isImageOutputFormatAvailable(format) {
  const safe = sanitizeImageOutputFormat(format)
  if (safe === 'empty') return true
  if (!convertCapabilities?.formats?.images) return true
  return convertCapabilities.formats.images[safe] !== false
}

function isConvertAudioFormatMissing() {
  return state.activeCategory === 'convert'
    && state.compressMode === 'mp3'
    && getSelectedAudioOutputFormat() === 'empty'
}

function isConvertVideoFormatMissing() {
  return state.activeCategory === 'convert'
    && state.compressMode === 'mp4'
    && getSelectedVideoOutputFormat() === 'empty'
}

function isConvertImageFormatMissing() {
  return state.activeCategory === 'convert'
    && state.compressMode === 'image'
    && getSelectedImageOutputFormat() === 'empty'
}

function isConvertFormatMissing() {
  return isConvertAudioFormatMissing() || isConvertVideoFormatMissing() || isConvertImageFormatMissing()
}

function refreshAudioFormatAvailability() {
  if (!mp3OutputFormat) return
  Array.from(mp3OutputFormat.options).forEach((option) => {
    const format = sanitizeAudioOutputFormat(option.value)
    if (format === 'empty') {
      option.disabled = false
      return
    }
    const available = isAudioOutputFormatAvailable(format)
    option.disabled = !available
    const base = option.dataset.label || option.textContent.replace(/\s+-\s+not available.*$/i, '')
    option.dataset.label = base
    option.textContent = available ? base : `${base} - not available in this FFmpeg`
  })

  const current = sanitizeAudioOutputFormat(mp3OutputFormat.value)
  if (!isAudioOutputFormatAvailable(current)) {
    mp3OutputFormat.value = 'empty'
    if (state.convertSettings?.mp3) state.convertSettings.mp3.outputFormat = 'empty'
    saveConvertSettings()
  }
  renderCustomSelect(mp3OutputFormat)
}

function refreshVideoFormatAvailability() {
  if (!mp4FormatGroup) return
  const current = getSelectedVideoOutputFormat()
  Array.from(mp4FormatGroup.options).forEach((option) => {
    const format = sanitizeVideoOutputFormat(option.value)
    const available = isVideoOutputFormatAvailable(format)
    option.disabled = !available
    if (format !== 'empty') {
      const base = option.dataset.label || option.textContent.replace(/\s+-\s+not available.*$/i, '')
      option.dataset.label = base
      option.textContent = available ? base : `${base} - not available in this FFmpeg`
    }
  })
  mp4FormatGroup.value = current
  if (!isVideoOutputFormatAvailable(current)) {
    mp4FormatGroup.value = 'empty'
    if (state.convertSettings?.mp4) state.convertSettings.mp4.outputFormat = 'empty'
    saveConvertSettings()
  }
  renderCustomSelect(mp4FormatGroup)
}

function refreshImageFormatAvailability() {
  if (!imageConvertFormat) return
  const current = getSelectedImageOutputFormat()
  Array.from(imageConvertFormat.options).forEach((option) => {
    const format = sanitizeImageOutputFormat(option.value)
    if (format === 'empty') {
      option.disabled = false
      return
    }
    const available = isImageOutputFormatAvailable(format)
    option.disabled = !available
    const base = option.dataset.label || option.textContent.replace(/\s+-\s+not available.*$/i, '')
    option.dataset.label = base
    option.textContent = available ? base : `${base} - not available in this FFmpeg`
  })
  imageConvertFormat.value = current
  if (!isImageOutputFormatAvailable(current)) {
    imageConvertFormat.value = 'empty'
    if (state.convertSettings?.image) state.convertSettings.image.outputFormat = 'empty'
    saveConvertSettings()
  }
  renderCustomSelect(imageConvertFormat)
}

async function loadConvertCapabilities() {
  if (!window.metaretry?.getConvertCapabilities) return
  try {
    convertCapabilities = await window.metaretry.getConvertCapabilities()
    refreshAudioFormatAvailability()
    refreshVideoFormatAvailability()
    if (convertCapabilities?.formats?.amr === false) {
      appendLog('AMR output is disabled because this FFmpeg build does not include the required encoder.', 'info')
    }
    if (convertCapabilities?.formats?.ogg === false) {
      appendLog('OGG output is disabled because this FFmpeg build does not include a Vorbis encoder.', 'info')
    }
    if (convertCapabilities?.formats?.webm === false) {
      appendLog('WEBM output is disabled because this FFmpeg build does not include the required video/audio encoders.', 'info')
    }
    const disabledImages = Object.entries(convertCapabilities?.formats?.images || {})
      .filter(([, available]) => available === false)
      .map(([format]) => format.toUpperCase())
    if (disabledImages.length > 0) {
      appendLog(`Disabled unsupported image formats: ${disabledImages.slice(0, 8).join(', ')}${disabledImages.length > 8 ? '...' : ''}`, 'info')
    }
  } catch (error) {
    appendLog(`Could not inspect FFmpeg audio encoders: ${error?.message || error}`, 'warn')
  }
}

function getConvertSettingsForMode() {
  const source = convertSettingsDraft || state.convertSettings
  if (state.compressMode === 'image') {
    const image = source.image || DEFAULT_CONVERT_SETTINGS.image
    return {
      outputFormat: sanitizeImageOutputFormat(image.outputFormat),
      quality: image.quality || 'balanced',
      maxWidth: Number(image.maxWidth || 0),
      stripMetadata: false
    }
  } else if (state.compressMode === 'mp4') {
    const mp4 = source.mp4 || DEFAULT_CONVERT_SETTINGS.mp4
    return {
      outputFormat: sanitizeVideoOutputFormat(mp4.outputFormat),
      crf: Number(mp4.crf || getMp4CrfForQuality(mp4.quality)),
      preset: mp4.preset || 'medium',
      maxHeight: Number(mp4.maxHeight || 0),
      fps: Number(mp4.fps || 0),
      audioBitrate: mp4.audioBitrate || '192k',
      faststart: mp4.faststart !== false,
      stripMetadata: false
    }
  }
  const mp3 = source.mp3 || DEFAULT_CONVERT_SETTINGS.mp3
  return {
    outputFormat: sanitizeAudioOutputFormat(mp3.outputFormat),
    bitrate: mp3.bitrate || '192k',
    channels: mp3.channels || 'auto',
    sampleRate: mp3.sampleRate || 'auto',
    normalize: Boolean(mp3.normalize),
    stripMetadata: false
  }
}

function applyCompressionPreset(type, preset) {
  const source = compressionSettingsDraft || state.compressionSettings
  const next = { ...source[type], preset }
  if (type === 'image') {
    if (preset === 'light') {
      next.format = 'jpg'
      next.maxWidth = '0'
      next.preserveQuality = false
    } else if (preset === 'strong') {
      next.format = 'webp'
      next.maxWidth = '1280'
      next.preserveQuality = false
    } else {
      next.format = 'jpg'
      next.maxWidth = '1920'
      next.preserveQuality = false
    }
  } else if (type === 'pdf') {
    if (preset === 'light') {
      next.profile = 'printer'
      next.resolution = '150'
    } else if (preset === 'strong') {
      next.profile = 'screen'
      next.resolution = '72'
    } else {
      next.profile = 'ebook'
      next.resolution = '110'
    }
  } else if (type === 'video') {
    if (preset === 'light') {
      next.targetFormat = 'mp4'
      next.maxHeight = '0'
      next.audioBitrate = '192k'
      next.preserveQuality = false
    } else if (preset === 'strong') {
      next.targetFormat = 'mp4'
      next.maxHeight = '720'
      next.audioBitrate = '128k'
      next.preserveQuality = false
    } else {
      next.targetFormat = 'mp4'
      next.maxHeight = '1080'
      next.audioBitrate = '160k'
      next.preserveQuality = false
    }
  }
  if (!compressionSettingsDraft) {
    compressionSettingsDraft = JSON.parse(JSON.stringify(state.compressionSettings))
  }
  compressionSettingsDraft[type] = next
  compressionSettingsDirty = true
}

function updateRunAvailability() {
  if (!runBtn) return
  const requiresConfirm = state.activeCategory === 'convert' || state.activeCategory === 'compress' || state.activeCategory === 'cleaner' || state.activeCategory === 'resize'
  runBtn.classList.toggle('requires-confirm', requiresConfirm)
  const isCheckMeta = state.activeCategory === 'cleaner' && state.activeSub === 'check-metadata'
  if (!requiresConfirm) {
    runBtn.disabled = false
    runBtn.removeAttribute('disabled')
    if (checkRunBtn) checkRunBtn.disabled = false
    return
  }
  const hasConfirmed = state.confirmedPaths.size > 0
  const ready = Boolean(state.outputDir) && hasConfirmed && state.isConfirmed && !isAnyProcessingActive()
  runBtn.disabled = !ready
  if (checkRunBtn) {
    const checkReady = hasConfirmed && state.isConfirmed && !isAnyProcessingActive()
    checkRunBtn.disabled = isCheckMeta ? !checkReady : true
  }
}

function invalidateConfirmState() {
  state.isConfirmed = false
  state.confirmedPaths.clear()
  updateRunAvailability()
}

const logState = {
  main: { msg: '', type: '', at: 0, count: 0, el: null },
  check: { msg: '', type: '', at: 0, count: 0, el: null }
}

function normalizeLogMessage(message, type) {
  let msg = String(message || '').trim()
  if (type === 'error' && msg && !/^(error|failed|\[error\])/i.test(msg)) {
    msg = `Error: ${msg}`
  }
  return msg || 'Unknown event'
}

function appendLogTo(container, message, type, stateRef, maxLines = 200) {
  if (!container) return
  const now = Date.now()
  const msg = normalizeLogMessage(message, type)
  if (stateRef.msg === msg && stateRef.type === type && now - stateRef.at < 1200) {
    stateRef.count += 1
    if (stateRef.el) {
      const label = stateRef.el.querySelector('.lm') || stateRef.el.querySelector('.check-log-msg')
      if (label) label.textContent = `${msg} (x${stateRef.count})`
    }
    return
  }

  stateRef.msg = msg
  stateRef.type = type
  stateRef.at = now
  stateRef.count = 1

  const time = new Date().toTimeString().slice(0, 8)
  let line
  if (container === consoleBody) {
    line = document.createElement('div')
    line.className = `log ${type}`
    line.innerHTML = `<span class="lt">${time}</span><span class="la">></span><span class="lm">${msg}</span>`
  } else {
    line = document.createElement('div')
    line.className = `check-log ${type}`
    line.innerHTML = `<span class="check-log-time">${time}</span><span class="check-log-msg">${msg}</span>`
  }
  container.appendChild(line)
  stateRef.el = line

  while (container.children.length > maxLines) {
    container.removeChild(container.firstChild)
  }
  container.scrollTop = container.scrollHeight
}

function appendLog(message, type = 'info') {
  appendLogTo(consoleBody, message, type, logState.main, 220)
}

function appendCheckLog(message, type = 'info') {
  appendLog(message, type)
}

function getActiveProcessingLabel() {
  if (state.activeProcessLabel) return state.activeProcessLabel
  if (state.isDownloading) return 'Download'
  if (state.pcCleanRunning) return 'Clean PC'
  if (state.isRunning) {
    if (state.activeCategory === 'convert') return 'Convert'
    if (state.activeCategory === 'compress') return 'Compress'
    if (state.activeCategory === 'cleaner' && state.activeSub === 'check-metadata') return 'Check Metadata'
    if (state.activeCategory === 'cleaner') return 'Clean Metadata'
    return 'Current task'
  }
  return ''
}

function isAnyProcessingActive() {
  return Boolean(state.isRunning || state.isDownloading || state.pcCleanRunning)
}

function showProcessingBusyWarning(nextTask = 'another task') {
  const active = getActiveProcessingLabel() || 'another task'
  const message = `${active} is already running. Please wait until it finishes before starting ${nextTask}.`
  if (processBusyText) processBusyText.textContent = message
  if (processBusyOverlay) processBusyOverlay.classList.add('open')
  appendLog(message, 'warn')
}

function blockIfProcessingBusy(nextTask) {
  if (!isAnyProcessingActive()) return false
  showProcessingBusyWarning(nextTask)
  return true
}

function triggerPageAnim() {
  if (!mainArea) return
  ANIM_MAP.forEach(({ sel, cls }) => {
    const el = document.querySelector(sel)
    if (el) el.classList.remove(cls)
  })

  const steps = document.querySelectorAll('.stepper-bar .step')
  steps.forEach((stepEl, i) => {
    if (STEP_CLASSES[i]) stepEl.classList.remove(STEP_CLASSES[i])
  })

  void mainArea.offsetWidth

  ANIM_MAP.forEach(({ sel, cls }) => {
    const el = document.querySelector(sel)
    if (el) el.classList.add(cls)
  })

  steps.forEach((stepEl, i) => {
    if (STEP_CLASSES[i]) stepEl.classList.add(STEP_CLASSES[i])
  })
}

function addLog(msg, type = '') {
  appendLog(msg, type || 'info')
}

function clearProcessTimers() {
  state.processTimers.forEach((id) => clearTimeout(id))
  state.processTimers = []
}

function resetProcessVisualState() {
  if (!procCard) return
  procCard.classList.remove('state-error', 'state-success')
  if (stateProcessingEl) stateProcessingEl.style.display = ''
  if (stateSuccessEl) stateSuccessEl.style.display = 'none'
  if (stateErrorEl) stateErrorEl.style.display = 'none'
  if (progressFillEl) {
    progressFillEl.classList.remove('fill-error')
    progressFillEl.style.width = '0%'
    const shimmer = progressFillEl.querySelector('.progress-shimmer')
    if (shimmer) shimmer.style.animation = ''
  }
  if (progressPctEl) progressPctEl.textContent = '0%'
  if (progressEtaEl) progressEtaEl.textContent = 'calculating...'
}

function renderProcessSteps() {
  if (!procStepsListEl) return
  procStepsListEl.innerHTML = ''
  PROCESS_STEPS.forEach((step, idx) => {
    const row = document.createElement('div')
    row.className = 'proc-step'
    row.dataset.stepIndex = String(idx)
    row.innerHTML = `
      <div class="proc-step-icon">${idx + 1}</div>
      <div class="proc-step-label">${step.label}</div>
    `
    procStepsListEl.appendChild(row)
  })
}

function getStepEl(index) {
  return procStepsListEl?.querySelector(`.proc-step[data-step-index="${index}"]`) || null
}

function setProgress(pct) {
  const safe = Math.max(0, Math.min(100, Number(pct) || 0))
  if (progressFillEl) progressFillEl.style.width = `${safe}%`
  if (progressPctEl) progressPctEl.textContent = `${Math.round(safe)}%`
}

function setEtaText(text) {
  if (progressEtaEl) progressEtaEl.textContent = text
}

function updateRealEta() {
  if (!progressEtaEl) return
  if (state.completedFiles <= 0 || state.totalFiles <= 0) {
    setEtaText('estimating...')
    return
  }
  const elapsedSec = Math.max(1, (Date.now() - state.processStartAt) / 1000)
  const avgPerFile = elapsedSec / state.completedFiles
  const remainingFiles = Math.max(0, state.totalFiles - state.completedFiles)
  const remainSec = Math.max(0, Math.ceil(remainingFiles * avgPerFile))
  setEtaText(remainingFiles === 0 ? 'finalizing...' : `~${remainSec}s remaining`)
}

function updateRealProgress() {
  const total = Math.max(1, state.totalFiles)
  const done = Math.max(0, Math.min(total, state.completedFiles))
  const pct = 15 + (done / total) * 75
  setProgress(Math.min(90, pct))
  updateRealEta()
}

function activateStep(index) {
  if (index < 0 || index >= PROCESS_STEPS.length) return
  state.processIndex = index
  const el = getStepEl(index)
  if (!el) return
  el.classList.remove('step-done', 'step-error')
  el.classList.add('step-active')
  const icon = el.querySelector('.proc-step-icon')
  if (icon) icon.textContent = '...'
}

function completeStep(index) {
  if (index < 0 || index >= PROCESS_STEPS.length) return
  const el = getStepEl(index)
  if (!el) return
  el.classList.remove('step-active', 'step-error')
  el.classList.add('step-done')
  const icon = el.querySelector('.proc-step-icon')
  if (icon) icon.textContent = 'v'
}

function errorStep(index, errorMessage) {
  clearProcessTimers()
  state.processFailedStep = index
  const failIndex = index >= 0 ? index : Math.max(0, state.processIndex)
  const el = getStepEl(failIndex)
  if (el) {
    el.classList.remove('step-active', 'step-done')
    el.classList.add('step-error')
    const icon = el.querySelector('.proc-step-icon')
    if (icon) icon.textContent = 'x'
  }
  if (progressFillEl) {
    const shimmer = progressFillEl.querySelector('.progress-shimmer')
    if (shimmer) shimmer.style.animation = 'none'
    progressFillEl.classList.add('fill-error')
  }
  addLog(`[ERROR] Step failed: ${errorMessage}`, 'error')
  addLog(`[ERROR] Process aborted at step: ${PROCESS_STEPS[failIndex]?.label || 'unknown'}`, 'error')
  addLog('[WARN] Output files may be incomplete', 'warn')
}

function startProcess(totalFiles = 0) {
  if (!processingOverlay) return
  state.processState = 'processing'
  state.processIndex = -1
  state.processFailedStep = -1
  state.processCancelRequested = false
  state.processOverlayHidden = false
  state.processStopPending = false
  state.totalFiles = Math.max(0, Number(totalFiles) || 0)
  state.completedFiles = 0
  state.resultNotified = false
  state.processStartAt = Date.now()
  resetProcessVisualState()
  renderProcessSteps()
  procTitleEl.textContent = getCurrentOperationTitle()
  procSubtitleEl.textContent = `// preparing ${getCurrentOperationTitle().toLowerCase()} pipeline...`
  if (procActionBtn) procActionBtn.textContent = 'Close'
  if (procStopBtn) {
    procStopBtn.hidden = false
    procStopBtn.disabled = false
    procStopBtn.textContent = 'Stop'
  }
  setProgress(3)
  setEtaText('estimating...')
  activateStep(0)
  processingOverlay.classList.add('visible')
}

function showSuccess() {
  if (!processingOverlay || state.processState === 'idle') return
  clearProcessTimers()
  state.processOverlayHidden = false
  state.processStopPending = false
  state.processState = 'success'
  if (procCard) {
    procCard.classList.remove('state-error')
    procCard.classList.add('state-success')
  }
  PROCESS_STEPS.forEach((_, idx) => completeStep(idx))
  if (stateProcessingEl) stateProcessingEl.style.display = 'none'
  if (stateSuccessEl) stateSuccessEl.style.display = ''
  if (stateErrorEl) stateErrorEl.style.display = 'none'
  procTitleEl.textContent = `${getCurrentOperationTitle()} Complete`
  procSubtitleEl.textContent = '// all files processed successfully'
  if (progressEtaEl) progressEtaEl.textContent = 'done'
  setProgress(100)
  if (procActionBtn) procActionBtn.textContent = 'v Close'
  if (procStopBtn) {
    procStopBtn.hidden = true
    procStopBtn.disabled = false
    procStopBtn.textContent = 'Stop'
  }
  notifyProcessResult('success')
}

function showError(message) {
  if (!processingOverlay || state.processState === 'idle') return
  state.processOverlayHidden = false
  state.processStopPending = false
  state.processState = 'error'
  if (procCard) {
    procCard.classList.remove('state-success')
    procCard.classList.add('state-error')
  }
  if (stateProcessingEl) stateProcessingEl.style.display = 'none'
  if (stateSuccessEl) stateSuccessEl.style.display = 'none'
  if (stateErrorEl) stateErrorEl.style.display = ''
  procTitleEl.textContent = 'Process Failed'
  procSubtitleEl.textContent = `// ${String(message || 'Unknown error')}`
  if (progressEtaEl) progressEtaEl.textContent = 'stopped'
  if (procActionBtn) procActionBtn.textContent = 'x Dismiss'
  if (procStopBtn) {
    procStopBtn.hidden = true
    procStopBtn.disabled = false
    procStopBtn.textContent = 'Stop'
  }
  notifyProcessResult('error', String(message || 'Unknown error'))
}

function closeOverlay() {
  clearProcessTimers()
  state.processState = 'idle'
  state.processIndex = -1
  state.processFailedStep = -1
  state.processCancelRequested = false
  state.processOverlayHidden = false
  state.processStopPending = false
  if (processingOverlay) processingOverlay.classList.remove('visible')
  if (procStopBtn) {
    procStopBtn.hidden = true
    procStopBtn.disabled = false
    procStopBtn.textContent = 'Stop'
  }
  resetProcessVisualState()
}

function hideOverlayWhileProcessing() {
  if (!processingOverlay || state.processState !== 'processing') return
  processingOverlay.classList.remove('visible')
  state.processOverlayHidden = true
  setStatus('background')
  appendLog('Processing is still running in the background. Click the yellow status badge to reopen the active task.', 'warn')
}

function reopenActiveProcessingOverlay() {
  if (!processingOverlay || !state.isRunning || state.processState !== 'processing') return
  state.processOverlayHidden = false
  processingOverlay.classList.add('visible')
  setStatus('processing')
}

function shouldSkipStopConfirm() {
  try {
    return localStorage.getItem(PROCESS_STOP_CONFIRM_KEY) === 'skip'
  } catch {
    return false
  }
}

function saveStopConfirmPreference(skip) {
  try {
    if (skip) localStorage.setItem(PROCESS_STOP_CONFIRM_KEY, 'skip')
    else localStorage.removeItem(PROCESS_STOP_CONFIRM_KEY)
  } catch { }
}

function openStopProcessDialog() {
  if (!processStopOverlay) return
  if (processStopDontAsk) processStopDontAsk.checked = false
  processStopOverlay.classList.add('open')
}

function closeStopProcessDialog() {
  if (!processStopOverlay) return
  processStopOverlay.classList.remove('open')
}

async function stopProcessingNow() {
  if (!state.isRunning || state.processState !== 'processing' || state.processStopPending) return
  state.processCancelRequested = true
  state.processStopPending = true
  if (procSubtitleEl) procSubtitleEl.textContent = '// stopping active process...'
  if (progressEtaEl) progressEtaEl.textContent = 'stopping...'
  if (procStopBtn) {
    procStopBtn.disabled = true
    procStopBtn.textContent = 'Stopping...'
  }
  appendLog('Stop requested by user. Attempting to terminate the active process...', 'warn')
  try {
    const res = await window.metaretry?.stopCurrentProcess?.()
    if (!res?.ok) {
      state.processStopPending = false
      if (procStopBtn) {
        procStopBtn.disabled = false
        procStopBtn.textContent = 'Stop'
      }
      appendLog(res?.error || 'Failed to stop the active process.', 'error')
      return
    }
  } catch (error) {
    state.processStopPending = false
    if (procStopBtn) {
      procStopBtn.disabled = false
      procStopBtn.textContent = 'Stop'
    }
    appendLog(error?.message || 'Failed to stop the active process.', 'error')
  }
}

function syncConvertSettingsUi() {
  if (!convertSettingsTitle) return
  const source = convertSettingsDraft || state.convertSettings
  const isMp4 = state.compressMode === 'mp4'
  const isImage = state.compressMode === 'image'
  const mp3 = source.mp3 || DEFAULT_CONVERT_SETTINGS.mp3
  const mp4 = source.mp4 || DEFAULT_CONVERT_SETTINGS.mp4

  convertSettingsTitle.textContent = `Convert Settings â€” ${isImage ? 'IMAGE' : isMp4 ? 'MP4' : 'MP3'}`
  convertSettingsSubtitle.textContent = isImage
    ? '// image convert settings will be added next'
    : isMp4
      ? '// tune MP4 output quality and compatibility'
      : '// choose output audio format, bitrate, and normalization'
  if (convertModeNote) {
    convertModeNote.textContent = `Mode is currently: ${isImage ? 'Convert Image' : isMp4 ? 'Convert mp4' : 'Convert mp3'} (change from sidebar)`
  }

  if (convertMp3Group) convertMp3Group.hidden = isMp4 || isImage
  if (convertMp4Group) convertMp4Group.hidden = !isMp4
  if (convertImageGroup) convertImageGroup.hidden = !isImage

  if (mp3OutputFormat) mp3OutputFormat.value = sanitizeAudioOutputFormat(mp3.outputFormat)
  refreshAudioFormatAvailability()
  if (mp3Bitrate) mp3Bitrate.value = String(mp3.bitrate || '192k')
  if (mp3Channels) mp3Channels.value = String(mp3.channels || 'auto')
  if (mp3SampleRate) mp3SampleRate.value = String(mp3.sampleRate || 'auto')
  if (mp3Normalize) mp3Normalize.checked = Boolean(mp3.normalize)

  refreshVideoFormatAvailability()
  if (mp4Preset) mp4Preset.value = String(mp4.preset || 'medium')
  if (mp4MaxHeight) mp4MaxHeight.value = String(mp4.maxHeight ?? 0)
  if (mp4Fps) mp4Fps.value = String(mp4.fps ?? 0)
  if (mp4AudioBitrate) mp4AudioBitrate.value = String(mp4.audioBitrate || '192k')
  if (mp4Faststart) mp4Faststart.checked = mp4.faststart !== false

  const image = source.image || DEFAULT_CONVERT_SETTINGS.image
  if (imageConvertFormat) imageConvertFormat.value = sanitizeImageOutputFormat(image.outputFormat)
  refreshImageFormatAvailability()
  if (imageConvertQuality) imageConvertQuality.value = String(image.quality || 'balanced')
  if (imageConvertMaxWidth) imageConvertMaxWidth.value = String(image.maxWidth ?? 0)

  if (mp4QualityGroup) {
    mp4QualityGroup.querySelectorAll('.preset-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.q === (mp4.quality || 'balanced'))
    })
  }

  if (convertSettingsNote) {
    if (isImage) {
      const outputFormat = sanitizeImageOutputFormat(image.outputFormat)
      convertSettingsNote.textContent = outputFormat === 'empty'
        ? 'Select Format is required. Choose the image output format before running Convert Image.'
        : `Output format: ${outputFormat.toUpperCase()}. Quality and max width control the final image export.`
    } else if (isMp4) {
      const outputFormat = sanitizeVideoOutputFormat(mp4.outputFormat)
      const q = mp4.quality || 'balanced'
      const text = outputFormat === 'empty'
        ? 'Select Format is required. Choose the video output container before running Convert.'
        : q === 'high'
          ? 'High quality uses a lower CRF value. Output size will be larger.'
          : q === 'small'
            ? 'Small output uses a higher CRF value. Quality may drop, size decreases.'
            : `Output format: ${outputFormat.toUpperCase()}. Balanced output targets good quality with reasonable file size.`
      convertSettingsNote.textContent = text
    } else {
      const outputFormat = sanitizeAudioOutputFormat(mp3.outputFormat)
      convertSettingsNote.textContent = outputFormat === 'empty'
        ? 'Select Format is required. Choose the audio output type before running Convert.'
        : mp3.normalize
          ? `Output format: ${getAudioOutputFormatLabel(outputFormat)}. Normalize audio is enabled.`
          : `Output format: ${getAudioOutputFormatLabel(outputFormat)}. Bitrate controls quality for compressed audio formats.`
    }
  }
}

function openConvertSettings() {
  if (!convertSettingsOverlay) return
  convertSettingsDraft = JSON.parse(JSON.stringify(state.convertSettings))
  convertSettingsDirty = false
  syncConvertSettingsUi()
  convertSettingsOverlay.classList.add('open')
}

function closeConvertSettings() {
  if (!convertSettingsOverlay) return
  convertSettingsOverlay.classList.remove('open')
  convertSettingsDraft = null
  convertSettingsDirty = false
}

function openConvertUnsavedDialog() {
  if (!convertUnsavedOverlay) return
  convertUnsavedOverlay.classList.add('open')
}

function closeConvertUnsavedDialog() {
  if (!convertUnsavedOverlay) return
  convertUnsavedOverlay.classList.remove('open')
}

function openConvertFormatRequiredDialog(mode = state.compressMode) {
  if (!convertFormatRequiredOverlay) return
  pendingConvertFormatMode = ['mp4', 'image'].includes(mode) ? mode : 'mp3'
  const titleEl = convertFormatRequiredOverlay.querySelector('.tool-unsaved-title')
  const textEl = convertFormatRequiredOverlay.querySelector('.tool-unsaved-text')
  if (titleEl) titleEl.textContent = pendingConvertFormatMode === 'image'
    ? 'Select Image Format'
    : pendingConvertFormatMode === 'mp4'
      ? 'Select Video Format'
      : 'Select Output Format'
  if (textEl) {
    textEl.textContent = pendingConvertFormatMode === 'image'
      ? 'You did not choose the image format yet. Open Convert Settings and select the format you want before running.'
      : pendingConvertFormatMode === 'mp4'
        ? 'You did not choose the video format yet. Open Convert Settings and select the format you want before running.'
        : 'You did not choose the audio format yet. Open Convert Settings and select the format you want before running.'
  }
  convertFormatRequiredOverlay.classList.add('open')
  appendLog(`Select an output ${pendingConvertFormatMode === 'image' ? 'image' : pendingConvertFormatMode === 'mp4' ? 'video' : 'audio'} format in Convert Settings before running.`, 'warn')
}

function closeConvertFormatRequiredDialog() {
  if (!convertFormatRequiredOverlay) return
  convertFormatRequiredOverlay.classList.remove('open')
}

function focusConvertOutputFormatSetting() {
  closeConvertFormatRequiredDialog()
  const targetMode = ['mp4', 'image'].includes(pendingConvertFormatMode) ? pendingConvertFormatMode : 'mp3'
  const targetSub = targetMode === 'image' ? 'convert-image' : targetMode === 'mp4' ? 'convert-mp4' : 'convert-mp3'
  categoryButtons.forEach((btn) => btn.classList.toggle('active', btn.dataset.category === 'convert'))
  subButtons.forEach((btn) => btn.classList.toggle('active', btn.dataset.sub === targetSub))
  syncSubListsVisibility('convert')
  state.activeSub = targetSub
  state.compressMode = targetMode
  updateCategoryUI('convert', targetMode === 'image' ? 'Convert Image' : targetMode === 'mp4' ? 'Convert mp4' : 'Convert mp3')
  openConvertSettings()
  window.setTimeout(() => {
    const target = targetMode === 'image' ? imageConvertFormatField : targetMode === 'mp4' ? mp4OutputFormatField : mp3OutputFormatField
    if (targetMode === 'mp3') mp3OutputFormat?.focus()
    if (targetMode === 'image') imageConvertFormat?.focus()
    target?.classList.add('tool-field-attention')
    window.setTimeout(() => target?.classList.remove('tool-field-attention'), 1200)
  }, 80)
}

function requestCloseConvertSettings() {
  if (convertSettingsDirty) {
    openConvertUnsavedDialog()
    return
  }
  closeConvertSettings()
}

function applyConvertSettingsFromUi() {
  if (!convertSettingsDraft) {
    convertSettingsDraft = JSON.parse(JSON.stringify(state.convertSettings))
  }
  if (state.compressMode === 'mp4') {
    convertSettingsDraft.mp4 = {
      ...convertSettingsDraft.mp4,
      outputFormat: sanitizeVideoOutputFormat(mp4FormatGroup?.value),
      quality: mp4QualityGroup?.querySelector('.preset-btn.active')?.dataset.q || convertSettingsDraft.mp4.quality || 'balanced',
      crf: getMp4CrfForQuality(mp4QualityGroup?.querySelector('.preset-btn.active')?.dataset.q || convertSettingsDraft.mp4.quality || 'balanced'),
      preset: mp4Preset?.value || 'medium',
      maxHeight: Number(mp4MaxHeight?.value || 0),
      fps: Number(mp4Fps?.value || 0),
      audioBitrate: mp4AudioBitrate?.value || '192k',
      faststart: Boolean(mp4Faststart?.checked),
      stripMetadata: false
    }
  } else if (state.compressMode === 'image') {
    convertSettingsDraft.image = {
      ...convertSettingsDraft.image,
      outputFormat: sanitizeImageOutputFormat(imageConvertFormat?.value),
      quality: imageConvertQuality?.value || 'balanced',
      maxWidth: Number(imageConvertMaxWidth?.value || 0),
      stripMetadata: false
    }
  } else {
    convertSettingsDraft.mp3 = {
      ...convertSettingsDraft.mp3,
      outputFormat: sanitizeAudioOutputFormat(mp3OutputFormat?.value),
      bitrate: mp3Bitrate?.value || '192k',
      channels: mp3Channels?.value || 'auto',
      sampleRate: mp3SampleRate?.value || 'auto',
      normalize: Boolean(mp3Normalize?.checked),
      stripMetadata: false
    }
  }
  state.convertSettings = JSON.parse(JSON.stringify(convertSettingsDraft))
  saveConvertSettings()
  convertSettingsDirty = false
  appendLog('Convert settings updated.', 'success')
  closeConvertSettings()
}

function syncCompressSettingsUi() {
  if (!compressPresetGroup) return
  const settings = getCompressionSettingsForCurrentType()
  compressSettingsTitle.textContent = `${getCompressionTypeLabel()} Settings`
  compressSettingsSubtitle.textContent = `// optimize ${state.compressionType} output size, speed, and quality`
  compressSettingsNote.textContent = settings.preserveQuality
    ? 'Preserve quality is enabled. Output may be larger, but visible quality loss is minimized.'
    : settings.preset === 'strong'
      ? 'Strong preset pushes harder compression for the smallest output size.'
      : settings.preset === 'light'
        ? 'Light preset favors output quality and faster processing.'
        : 'Balanced preset tuned for reliable compression and clean output quality.'

  compressPresetGroup.querySelectorAll('.preset-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.preset === settings.preset)
  })

  imageSettingsGroup.hidden = state.compressionType !== 'image'
  pdfSettingsGroup.hidden = state.compressionType !== 'pdf'
  videoSettingsGroup.hidden = state.compressionType !== 'video'

  const source = compressionSettingsDraft || state.compressionSettings
  imageOutputFormat.value = source.image.format
  imageMaxWidth.value = source.image.maxWidth
  imagePreserveQuality.checked = Boolean(source.image.preserveQuality)
  pdfProfile.value = source.pdf.profile
  pdfColorImageResolution.value = source.pdf.resolution
  videoTargetFormat.value = source.video.targetFormat
  videoMaxHeight.value = source.video.maxHeight
  videoAudioBitrate.value = source.video.audioBitrate
  videoPreserveQuality.checked = Boolean(source.video.preserveQuality)
}

function openCompressSettings() {
  if (!compressSettingsOverlay) return
  state.isCompressSettingsOpen = true
  compressionSettingsDraft = JSON.parse(JSON.stringify(state.compressionSettings))
  compressionSettingsDirty = false
  syncCompressSettingsUi()
  compressSettingsOverlay.classList.add('open')
}

function closeCompressSettings() {
  if (!compressSettingsOverlay) return
  state.isCompressSettingsOpen = false
  compressionSettingsDraft = null
  compressionSettingsDirty = false
  compressSettingsOverlay.classList.remove('open')
}

function openCompressUnsavedDialog() {
  if (!compressUnsavedOverlay) return
  compressUnsavedOverlay.classList.add('open')
}

function closeCompressUnsavedDialog() {
  if (!compressUnsavedOverlay) return
  compressUnsavedOverlay.classList.remove('open')
}

function requestCloseCompressSettings() {
  if (compressionSettingsDirty) {
    openCompressUnsavedDialog()
    return
  }
  closeCompressSettings()
}

function applyCompressSettingsFromUi() {
  if (!compressionSettingsDraft) {
    compressionSettingsDraft = JSON.parse(JSON.stringify(state.compressionSettings))
  }
  const type = state.compressionType
  if (!type) return
  if (type === 'image') {
    compressionSettingsDraft.image = {
      ...compressionSettingsDraft.image,
      format: imageOutputFormat.value,
      maxWidth: imageMaxWidth.value,
      stripMetadata: false,
      preserveQuality: imagePreserveQuality.checked
    }
  } else if (type === 'pdf') {
    compressionSettingsDraft.pdf = {
      ...compressionSettingsDraft.pdf,
      profile: pdfProfile.value,
      resolution: pdfColorImageResolution.value
    }
  } else if (type === 'video') {
    compressionSettingsDraft.video = {
      ...compressionSettingsDraft.video,
      targetFormat: videoTargetFormat.value,
      maxHeight: videoMaxHeight.value,
      audioBitrate: videoAudioBitrate.value,
      preserveQuality: videoPreserveQuality.checked
    }
  }
  state.compressionSettings = JSON.parse(JSON.stringify(compressionSettingsDraft))
  saveCompressionSettings()
  compressionSettingsDirty = false
  appendLog(`${getCompressionTypeLabel()} settings updated.`, 'success')
  closeCompressSettings()
}

function ensureCompressModeRow() {
  let row = document.getElementById('compressModeRow')
  if (row && row.dataset.bound === '1') return row
  if (row && row.dataset.bound !== '1') {
    row.querySelectorAll('.compress-mode-btn').forEach((btn) => {
      addPressFx(btn)
      btn.addEventListener('click', () => {
        if (state.activeCategory !== 'convert') return
        state.compressMode = btn.dataset.mode === 'mp4' ? 'mp4' : 'mp3'
        row.querySelectorAll('.compress-mode-btn').forEach((b) => b.classList.remove('active'))
        btn.classList.add('active')
        updateCompressLabels()
        appendLog(`Convert mode changed: ${state.compressMode.toUpperCase()}`, 'value')
      })
    })
    row.dataset.bound = '1'
    return row
  }
  const stepbar = document.querySelector('.stepbar')
  if (!stepbar || !stepbar.parentElement) return null

  row = document.createElement('div')
  row.id = 'compressModeRow'
  row.className = 'compress-mode-row'
  row.innerHTML = `
    <button class="compress-mode-btn active" data-mode="mp4">Convert mp4</button>
    <button class="compress-mode-btn" data-mode="mp3">Convert mp3</button>
    <button class="compress-mode-btn" data-mode="image">Convert Image</button>
  `
  stepbar.insertAdjacentElement('afterend', row)

  row.querySelectorAll('.compress-mode-btn').forEach((btn) => {
    addPressFx(btn)
    btn.addEventListener('click', () => {
      if (state.activeCategory !== 'convert') return
      state.compressMode = ['mp4', 'mp3', 'image'].includes(btn.dataset.mode) ? btn.dataset.mode : 'mp4'
      row.querySelectorAll('.compress-mode-btn').forEach((b) => b.classList.remove('active'))
      btn.classList.add('active')
      updateCompressLabels()
      appendLog(`Convert mode changed: ${state.compressMode.toUpperCase()}`, 'value')
    })
  })
  row.dataset.bound = '1'

  return row
}

function showCompressModeRow(show) {
  const row = ensureCompressModeRow()
  if (!row) return
  row.style.display = show ? 'grid' : 'none'
  row.querySelectorAll('.compress-mode-btn').forEach((btn) => {
    const active = btn.dataset.mode === state.compressMode
    btn.classList.toggle('active', active)
  })
}

function updateCompressLabels() {
  const label = state.compressMode === 'image'
    ? 'Convert Image'
    : state.compressMode === 'mp3'
      ? 'Convert mp3'
      : 'Convert mp4'
  runBtn.textContent = `Run - ${label}`
  featureHint.textContent = `// ${label.toLowerCase()} > select files > save to > run`
  infoTextEl.textContent = state.compressMode === 'image'
    ? 'Convert Image has been added. Image output options will be configured next.'
    : state.compressMode === 'mp3'
      ? 'Accepts video/audio files. Choose an audio output format in Convert Settings.'
      : 'Accepts video/audio files. Choose a video output format in Convert Settings.'
}

function updateCompressionLabels() {
  const label = getCompressionTypeLabel()
  runBtn.textContent = `Run - ${label}`
  optionsBtn.textContent = getCategorySettingLabel('compress')
  featureHint.textContent = `// ${label.toLowerCase()} > select files > save to > confirm`
  if (state.compressionType === 'image') {
    infoTextEl.textContent = 'Re-encode images with format, width, and metadata control.'
  } else if (state.compressionType === 'pdf') {
    infoTextEl.textContent = 'Shrink PDF files through Ghostscript quality profiles.'
  } else {
    infoTextEl.textContent = 'Compress videos with bitrate, resolution, and format targets.'
  }
}

function updateFilesCounter() {
  if (!filesCounterEl) return
  filesCounterEl.textContent = `${state.selectedPaths.size} / ${state.inputPaths.length} selected`
}

function renderFilePanel() {
  if (!fileListEl || !panelEmptyEl) return
  fileListEl.innerHTML = ''

  if (state.inputPaths.length === 0) {
    panelEmptyEl.style.display = 'grid'
    fileListEl.style.display = 'none'
    updateFilesCounter()
    renderResizeReadyFiles()
    return
  }

  panelEmptyEl.style.display = 'none'
  fileListEl.style.display = 'flex'

  state.inputPaths.forEach((filePath) => {
    const row = document.createElement('button')
    row.type = 'button'
    row.className = 'file-item'
    row.dataset.path = filePath

    const isSelected = state.selectedPaths.has(filePath)
    if (isSelected) row.classList.add('selected')

    const name = baseName(filePath)
    const ext = getFileExt(filePath).replace('.', '').toUpperCase() || 'FILE'

    row.innerHTML = `
      <span class="file-item-check">${isSelected ? 'v' : ''}</span>
      <span class="file-item-name">${name}</span>
      <span class="file-item-ext">${ext}</span>
    `

    row.addEventListener('click', () => {
      if (state.selectedPaths.has(filePath)) state.selectedPaths.delete(filePath)
      else state.selectedPaths.add(filePath)
      invalidateConfirmState()
      persistAndRenderFilePanel()
    })

    fileListEl.appendChild(row)
  })

  updateFilesCounter()
  renderResizeReadyFiles()
}

function renderCheckFileChips() {
  return
}

function renderCheckSteps() {
  return
}

function setCheckStepState(index, stateName) {
  return
}

function setCheckProgress(pct) {
  return
}

function setCheckEtaText(text) {
  return
}

function setCheckStatus(mode, subtitle) {
  return
}

function resetCheckOverlay() {
  logState.check = { msg: '', type: '', at: 0, count: 0, el: null }
  if (checkLoadingFile) checkLoadingFile.textContent = 'Waiting for files...'
}

function resetCheckResults() {
  state.checkMetaResult = null
  state.checkMetaResults = []
  if (checkStateResult) checkStateResult.hidden = true
  if (checkStateLoading) checkStateLoading.hidden = false
  if (checkResultTitle) {
    checkResultTitle.textContent = 'Metadata Clean'
    checkResultTitle.classList.remove('is-clean', 'is-medium', 'is-dirty')
  }
  if (checkResultSub) checkResultSub.textContent = 'No hidden metadata found.'
  if (checkResultRisk) checkResultRisk.textContent = '0%'
  if (checkResultFields) checkResultFields.textContent = '0'
  if (checkResultType) checkResultType.textContent = '-'
  if (checkResultSample) checkResultSample.textContent = '-'
  if (checkRiskBadge) {
    checkRiskBadge.textContent = '0% Risk'
    checkRiskBadge.classList.remove('clean', 'medium', 'dirty')
  }
  if (checkSafeCount) checkSafeCount.textContent = '0'
  if (checkMediumCount) checkMediumCount.textContent = '0'
  if (checkRiskCount) checkRiskCount.textContent = '0'
  if (checkFilesWrap) checkFilesWrap.hidden = true
  if (checkFilesCount) checkFilesCount.textContent = '0 files flagged'
  if (checkFilesList) checkFilesList.innerHTML = ''
  if (checkInsightSummary) checkInsightSummary.textContent = '-'
  if (checkInsightAreas) checkInsightAreas.textContent = '-'
  if (checkInsightPrimary) checkInsightPrimary.textContent = '-'
  if (checkInsightNotes) checkInsightNotes.textContent = '-'
  switchCheckTab('result')
}

function setCheckMetadataMode(enabled) {
  if (checkMetaView) checkMetaView.hidden = !enabled
  if (stepperBar) stepperBar.style.display = enabled ? 'none' : ''
  if (actionWrap) actionWrap.style.display = enabled ? 'none' : ''
  if (infoRow) infoRow.style.display = enabled ? 'none' : ''
  if (consoleCard) consoleCard.style.display = ''
  if (runBtn) runBtn.style.display = enabled ? 'none' : ''
  if (optionsBtn) optionsBtn.style.display = ''
  if (filesPanel) filesPanel.style.display = ''
  if (enabled) {
    renderCheckFileChips()
    resetCheckOverlay()
  } else {
    resetCheckResults()
    if (checkOverlay) checkOverlay.classList.remove('open')
  }
}

function setCleanPcMode(enabled) {
  if (cleanPcView) {
    cleanPcView.hidden = !enabled
    cleanPcView.style.display = enabled ? 'flex' : 'none'
  }
  if (stepperBar) stepperBar.style.display = enabled ? 'none' : ''
  if (actionWrap) actionWrap.style.display = enabled ? 'none' : ''
  if (infoRow) infoRow.style.display = enabled ? 'none' : ''
  if (consoleCard) consoleCard.style.display = enabled ? 'none' : ''
  if (runBtn) runBtn.style.display = enabled ? 'none' : ''
  if (optionsBtn) optionsBtn.style.display = enabled ? 'none' : ''
  if (filesPanel) filesPanel.style.display = enabled ? 'none' : ''
  if (enabled) {
    resetCompressState()
    refreshPcCooldown()
  }
}

function setDownloadMode(enabled) {
  if (downloadView) downloadView.hidden = !enabled
  if (stepperBar) stepperBar.style.display = enabled ? 'none' : ''
  if (actionWrap) actionWrap.style.display = enabled ? 'none' : ''
  if (infoRow) infoRow.style.display = enabled ? 'none' : ''
  if (consoleCard) consoleCard.style.display = enabled ? 'none' : ''
  if (runBtn) runBtn.style.display = enabled ? 'none' : ''
  if (optionsBtn) optionsBtn.style.display = ''
  if (filesPanel) filesPanel.style.display = enabled ? 'none' : ''
  if (enabled) {
    renderDownloadList()
    void refreshDownloadAvailability()
  }
}

function setResizeMode(enabled) {
  if (resizeView) {
    resizeView.hidden = !enabled
    resizeView.style.display = enabled ? 'block' : 'none'
  }
  if (mainArea) mainArea.classList.toggle('resize-snow-active', enabled)
  if (stepperBar) stepperBar.style.display = enabled ? 'none' : ''
  if (actionWrap) actionWrap.style.display = enabled ? 'none' : ''
  if (infoRow) infoRow.style.display = enabled ? 'none' : ''
  if (consoleCard) consoleCard.style.display = enabled ? 'none' : ''
  if (runBtn) runBtn.style.display = enabled ? 'none' : ''
  if (optionsBtn) optionsBtn.style.display = enabled ? 'none' : ''
  if (resizeHeaderActions) {
    const resizeHeaderBtns = resizeHeaderActions.querySelectorAll('.header-btn')
    resizeHeaderBtns.forEach((btn) => { btn.style.display = enabled ? 'inline-flex' : 'none' })
  }
  if (filesPanel) filesPanel.style.display = enabled ? 'none' : ''
  if (enabled) {
    syncResizeModeUi()
    renderResizeReadyFiles()
    renderResizeOutputs()
    renderResizeHistory()
    updateResizeSummary()
    startResizeFx()
  } else {
    stopResizeFx()
    closeResizeUnsavedDialog()
    closeResizeSettings()
  }
}

function syncResizeModeUi() {
  const isVideo = isResizeVideoMode()
  if (resizeView) resizeView.classList.toggle('resize-image-mode', !isVideo)
  if (resizeModeKicker) resizeModeKicker.textContent = isVideo ? 'RESIZE VIDEO' : 'RESIZE IMAGE'
  if (resizeModeTitle) resizeModeTitle.textContent = isVideo ? 'Social Size Studio' : 'Image Size Studio'
  if (resizeModeSub) resizeModeSub.textContent = isVideo
    ? '// choose settings, then run resize'
    : '// choose canvas size, then export resized images'
  if (resizeSelectBtn) resizeSelectBtn.textContent = isVideo ? 'Select videos' : 'Select images'
  if (resizeRunBtn) resizeRunBtn.textContent = isVideo ? 'Resize Videos' : 'Resize Images'
  if (resizeOutputEmpty) resizeOutputEmpty.textContent = isVideo ? 'No resized videos yet.' : 'No resized images yet.'
  if (resizeReadyCount && (!state.inputPaths || state.inputPaths.length === 0)) {
    resizeReadyCount.textContent = isVideo
      ? 'Select videos to prepare the resize queue.'
      : 'Select images to prepare the resize queue.'
  }
  if (resizeFxLabel) resizeFxLabel.innerHTML = isVideo ? 'Metaretry <span>v1.0</span>' : 'Pixel Lab <span>image mode</span>'
  renderResizePresetGrid()
}

function renderResizePresetGrid() {
  if (!resizePresetGrid) return
  const mode = getResizeModeKey()
  const presets = RESIZE_PRESETS[mode] || []
  const currentActive = getResizeSettings()?.presetKey
  resizePresetGrid.innerHTML = ''
  presets.forEach((preset, index) => {
    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = `rv-preset ${(currentActive && currentActive === preset.key) || (!currentActive && index === 0) ? 'active' : ''}`
    btn.dataset.w = String(preset.w)
    btn.dataset.h = String(preset.h)
    btn.dataset.key = preset.key
    btn.innerHTML = `<span>${preset.brand}</span><b>${preset.title}</b><small>${preset.size}</small>`
    resizePresetGrid.appendChild(btn)
    addPressFx(btn)
  })
  if (!resizePresetGrid.querySelector('.rv-preset.active')) {
    resizePresetGrid.querySelector('.rv-preset')?.classList.add('active')
  }
  const active = resizePresetGrid.querySelector('.rv-preset.active')
  if (active) {
    if (resizeWidth) resizeWidth.value = active.dataset.w || resizeWidth.value || '1080'
    if (resizeHeight) resizeHeight.value = active.dataset.h || resizeHeight.value || '1080'
    if (resizePresetLabel) {
      resizePresetLabel.textContent = `${active.querySelector('span')?.textContent || ''} ${active.querySelector('b')?.textContent || ''}`.trim()
    }
  }
  updateResizeSummary()
  updateResizeApplyState()
}

function initResizeFx() {
  if (resizeFxState.initialized || !resizeFxWrap || !resizeFxCanvas || !resizeFxBlob) return
  resizeFxState.initialized = true
  resizeFxState.orbs = Array.from({ length: 5 }, (_, i) => ({
    x: Math.random() * 800,
    y: Math.random() * 200,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.35,
    r: 70 + Math.random() * 100,
    hue: [260, 220, 280, 200, 300][i],
    phase: Math.random() * Math.PI * 2
  }))
  const syncSize = () => {
    if (!resizeFxWrap || !resizeFxCanvas) return
    resizeFxCanvas.width = resizeFxWrap.offsetWidth
    resizeFxCanvas.height = resizeFxWrap.offsetHeight
  }
  syncSize()
  window.addEventListener('resize', syncSize)
  resizeFxWrap.addEventListener('mousemove', (event) => {
    const rect = resizeFxWrap.getBoundingClientRect()
    const x = event.clientX - rect.left
    const y = event.clientY - rect.top
    resizeFxState.mouse.x = x
    resizeFxState.mouse.y = y
    resizeFxBlob.style.left = `${x}px`
    resizeFxBlob.style.top = `${y}px`
  })
  resizeFxWrap.addEventListener('mouseleave', () => {
    resizeFxBlob.style.left = '50%'
    resizeFxBlob.style.top = '50%'
    resizeFxState.mouse.x = resizeFxWrap.offsetWidth * 0.5
    resizeFxState.mouse.y = resizeFxWrap.offsetHeight * 0.5
  })
}

function drawResizeFx() {
  if (!resizeFxState.running || !resizeFxCanvas) return
  const ctx = resizeFxCanvas.getContext('2d')
  if (!ctx) return
  const width = resizeFxCanvas.width
  const height = resizeFxCanvas.height
  const imageMode = !isResizeVideoMode()
  resizeFxState.t += 0.008
  ctx.clearRect(0, 0, width, height)

  resizeFxState.orbs.forEach((o) => {
    o.x += o.vx
    o.y += o.vy
    o.phase += 0.006
    const pulse = 1 + (0.15 * Math.sin(o.phase))
    if (o.x < -o.r || o.x > width + o.r) o.vx *= -1
    if (o.y < -o.r || o.y > height + o.r) o.vy *= -1
    const dx = resizeFxState.mouse.x - o.x
    const dy = resizeFxState.mouse.y - o.y
    const dist = Math.hypot(dx, dy)
    if (dist < 250) {
      o.x -= dx * 0.003
      o.y -= dy * 0.003
    }
    const grad = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, o.r * pulse)
    if (imageMode) {
      grad.addColorStop(0, `hsla(${(o.hue + 55) % 360},85%,62%,0.16)`)
      grad.addColorStop(1, `hsla(${(o.hue + 55) % 360},85%,62%,0)`)
    } else {
      grad.addColorStop(0, `hsla(${o.hue},80%,60%,0.14)`)
      grad.addColorStop(1, `hsla(${o.hue},80%,60%,0)`)
    }
    ctx.beginPath()
    ctx.arc(o.x, o.y, o.r * pulse, 0, Math.PI * 2)
    ctx.fillStyle = grad
    ctx.fill()
  })

  ctx.beginPath()
  const baseline = imageMode ? height * 0.68 : height * 0.72
  const ampA = imageMode ? 10 : 14
  const ampB = imageMode ? 4 : 7
  ctx.moveTo(0, baseline + Math.sin(resizeFxState.t) * (imageMode ? 6 : 8))
  for (let x = 0; x <= width; x += 4) {
    ctx.lineTo(x, baseline + Math.sin(x * 0.012 + resizeFxState.t) * ampA + Math.sin(x * 0.025 - resizeFxState.t * 0.7) * ampB)
  }
  ctx.strokeStyle = imageMode ? 'rgba(22,190,199,0.16)' : 'rgba(120,80,255,0.12)'
  ctx.lineWidth = 1.5
  ctx.stroke()
  resizeFxState.frame = requestAnimationFrame(drawResizeFx)
}

function startResizeFx() {
  initResizeFx()
  if (resizeFxState.running || !resizeFxWrap) return
  resizeFxState.running = true
  if (resizeFxBlob) {
    resizeFxBlob.style.left = '50%'
    resizeFxBlob.style.top = '50%'
  }
  drawResizeFx()
}

function stopResizeFx() {
  resizeFxState.running = false
  if (resizeFxState.frame) {
    cancelAnimationFrame(resizeFxState.frame)
    resizeFxState.frame = 0
  }
}

const PC_PROGRESS_CIRC = 628
const CLEAN_PC_MAX_TARGETS = 3
const CLEAN_PC_COOLDOWN_MS = 30 * 60 * 1000
const PC_CLEAN_TASKS = {
  'temporary-files': { title: 'Cleaning temporary files', detail: 'Windows Temp, AppData Temp, and stale leftovers', type: 'clean' },
  'cache-folders': { title: 'Cleaning cache folders', detail: 'Browser cache, thumbnails, and system cache candidates', type: 'clean' },
  'ram-cache': { title: 'Inspecting RAM standby cache', detail: 'Memory pressure and stale cached pages', type: 'scan' },
  'browser-traces': { title: 'Cleaning browser traces', detail: 'Code cache, GPU cache, and disposable browser assets', type: 'clean' },
  'system-logs': { title: 'Cleaning system logs', detail: 'Crash dumps, WER reports, and old diagnostic leftovers', type: 'clean' },
  'recycle-traces': { title: 'Cleaning recycle traces', detail: 'Recycle Bin references and removable leftovers', type: 'warn' }
}

function sleep(ms) {
  return new Promise((resolve) => {
    pcCleanTimer = setTimeout(resolve, ms)
  })
}

function setPcProgress(percent) {
  const pct = Math.max(0, Math.min(100, Math.round(percent)))
  if (pcProgressPct) pcProgressPct.textContent = `${pct}%`
  if (pcProgressFill) pcProgressFill.style.strokeDashoffset = String(PC_PROGRESS_CIRC - (PC_PROGRESS_CIRC * pct / 100))
  if (pcProgressGlow) pcProgressGlow.style.strokeDashoffset = String(PC_PROGRESS_CIRC - (PC_PROGRESS_CIRC * pct / 100))
}

function addPcLog(message, type = 'scan') {
  if (!pcLogFeed) return
  const line = document.createElement('div')
  line.className = `pc-log ${type}`
  line.innerHTML = `<span></span><b>${new Date().toTimeString().slice(0, 8)}</b>${message}`
  pcLogFeed.prepend(line)
  while (pcLogFeed.children.length > 9) {
    pcLogFeed.removeChild(pcLogFeed.lastElementChild)
  }
}

function updatePcTargetCount() {
  if (!pcTargetCount) return
  const total = document.querySelectorAll('.pc-target').length
  const active = document.querySelectorAll('.pc-target.active').length
  pcTargetCount.textContent = `${active} / ${total}`
}

function getSelectedPcTargets() {
  return Array.from(document.querySelectorAll('.pc-target.active'))
    .map((target) => target.dataset.cleanTarget)
    .filter(Boolean)
}

function formatCountdown(ms) {
  const total = Math.max(0, Math.ceil(ms / 1000))
  const min = Math.floor(total / 60)
  const sec = total % 60
  return `${min}:${String(sec).padStart(2, '0')}`
}

function getPcCooldownRemaining() {
  const nextAllowed = Number(localStorage.getItem(CLEAN_PC_COOLDOWN_KEY) || '0')
  return Math.max(0, nextAllowed - Date.now())
}

function startPcCooldown(ms = CLEAN_PC_COOLDOWN_MS) {
  localStorage.setItem(CLEAN_PC_COOLDOWN_KEY, String(Date.now() + ms))
  refreshPcCooldown()
}

function refreshPcCooldown() {
  clearTimeout(pcCooldownTimer)
  const remaining = getPcCooldownRemaining()
  if (!cleanPcRunBtn || state.pcCleanRunning) return
  if (remaining <= 0) {
    cleanPcRunBtn.disabled = false
    if (pcProgressLabel) pcProgressLabel.textContent = getCleanPcCopy().start
    return
  }
  cleanPcRunBtn.disabled = true
  if (pcProgressLabel) pcProgressLabel.textContent = `${getCleanPcCopy().wait} ${formatCountdown(remaining)}`
  pcCooldownTimer = setTimeout(refreshPcCooldown, 1000)
}

function setPcPreflightOpen(open) {
  if (!pcPreflightOverlay) return
  pcPreflightOverlay.classList.toggle('open', Boolean(open))
}

function renderPcBusyApps(apps = []) {
  if (!pcPreflightApps) return
  const copy = getCleanPcCopy()
  if (!apps.length) {
    pcPreflightApps.innerHTML = `<span class="safe">${copy.preflightSafe}</span>`
    if (pcPreflightCloseApps) pcPreflightCloseApps.textContent = copy.start
    return
  }
  if (pcPreflightCloseApps) pcPreflightCloseApps.textContent = copy.preflightCloseApps
  pcPreflightApps.innerHTML = apps.map((app) => `<span>${app.label || app.exe}</span>`).join('')
}

function applyCleanPcTranslations() {
  const copy = getCleanPcCopy()
  const setText = (selector, text) => {
    const el = document.querySelector(selector)
    if (el) el.textContent = text
  }
  setText('.pc-cleaner-brand', copy.title)
  setText('.pc-cleaner-sub', copy.subtitle)
  setText('.pc-target-title', copy.targetTitle)
  setText('.pc-target-sub', copy.targetSub)
  setText('.pc-target-badge', copy.safe)
  setText('.pc-target-insight span', copy.selectedTargets)
  setText('.pc-target-insight p', copy.insight)
  setText('.pc-preflight-kicker', copy.preflightKicker)
  setText('.pc-preflight-title', copy.preflightTitle)
  setText('.pc-preflight-text', copy.preflightText)
  setText('#pcPreflightClose', copy.preflightClose)
  setText('#pcPreflightCloseApps', copy.preflightCloseApps)
  document.querySelectorAll('.pc-target').forEach((target) => {
    const item = copy.targets[target.dataset.cleanTarget]
    if (!item) return
    const title = target.querySelector('b')
    const sub = target.querySelector('small')
    if (title) title.textContent = item[0]
    if (sub) sub.textContent = item[1]
  })
  document.querySelectorAll('.pc-stat span').forEach((el, index) => {
    if (copy.stats[index]) el.textContent = copy.stats[index]
  })
  if (!state.pcCleanRunning && getPcCooldownRemaining() <= 0) {
    if (pcTaskTitle) pcTaskTitle.textContent = copy.readyTitle
    if (pcTaskDetail) pcTaskDetail.textContent = copy.readyDetail
    if (pcProgressLabel) pcProgressLabel.textContent = copy.start
  }
  if (pcLogFeed && pcLogFeed.children.length === 1 && /(Waiting|En attente)/i.test(pcLogFeed.textContent)) {
    pcLogFeed.innerHTML = `<div class="pc-log scan"><span></span><b>00:00:00</b>${copy.waitingLog}</div>`
  }
}

function pulsePcTargetsPanel() {
  const now = Date.now()
  if (now - lastPcTargetPulseAt < 10000) return
  lastPcTargetPulseAt = now
  const panel = document.querySelector('.pc-target-panel')
  if (!panel) return
  panel.classList.remove('needs-target')
  void panel.offsetWidth
  panel.classList.add('needs-target')
  setTimeout(() => panel.classList.remove('needs-target'), 900)
}

async function requestPcCleanStart() {
  const copy = getCleanPcCopy()
  if (blockIfProcessingBusy('Clean PC')) return
  const selectedTargets = getSelectedPcTargets()
  if (!selectedTargets.length) {
    pulsePcTargetsPanel()
    addPcLog('Select at least one cleanup target before scanning.', 'warn')
    appendLog('Clean PC: select at least one cleanup target before scanning.', 'warn')
    return
  }
  if (selectedTargets.length > CLEAN_PC_MAX_TARGETS) {
    addPcLog(`Select up to ${CLEAN_PC_MAX_TARGETS} cleanup targets only.`, 'warn')
    appendLog(`Clean PC: select up to ${CLEAN_PC_MAX_TARGETS} cleanup targets only.`, 'warn')
    return
  }
  const remaining = getPcCooldownRemaining()
  if (remaining > 0) {
    addPcLog(`Clean PC cooldown active. Try again in ${formatCountdown(remaining)}.`, 'warn')
    return
  }

  pcPendingTargets = selectedTargets
  setPcPreflightOpen(true)
  if (pcPreflightApps) pcPreflightApps.textContent = copy.preflightChecking
  if (pcPreflightCloseApps) pcPreflightCloseApps.disabled = true
  const busy = await window.metaretry?.getCleanPcBusyApps?.()
  renderPcBusyApps(busy?.apps || [])
  if (pcPreflightCloseApps) pcPreflightCloseApps.disabled = false
}

function animatePcNumber(el, from, to, duration = 420) {
  if (!el) return
  const start = performance.now()
  const diff = to - from
  const tick = (now) => {
    const t = Math.min((now - start) / duration, 1)
    const eased = 1 - Math.pow(1 - t, 3)
    el.textContent = String(Math.round(from + diff * eased))
    if (t < 1) {
      pcCountTimers.push(requestAnimationFrame(tick))
    }
  }
  pcCountTimers.push(requestAnimationFrame(tick))
}

function showPcCompletePulse() {
  if (!cleanPcView) return
  const pulse = document.createElement('div')
  pulse.className = 'pc-complete-pulse'
  pulse.innerHTML = '<div><span></span></div>'
  cleanPcView.appendChild(pulse)
  setTimeout(() => pulse.classList.add('show'), 20)
  setTimeout(() => {
    pulse.classList.remove('show')
    setTimeout(() => pulse.remove(), 280)
  }, 1500)
}

function resetPcCleanerUi() {
  const copy = getCleanPcCopy()
  clearTimeout(pcCleanTimer)
  pcCleanTimer = null
  pcCountTimers.forEach((id) => cancelAnimationFrame(id))
  pcCountTimers = []
  state.pcCleanRunning = false
  if (state.activeProcessLabel === 'Clean PC') state.activeProcessLabel = ''
  setPcProgress(0)
  if (pcProgressWrap) pcProgressWrap.classList.remove('processing', 'complete')
  if (pcProgressLabel) pcProgressLabel.textContent = copy.start
  if (pcTaskIcon) pcTaskIcon.className = 'pc-task-icon'
  if (pcTaskTitle) pcTaskTitle.textContent = copy.readyTitle
  if (pcTaskDetail) pcTaskDetail.textContent = copy.readyDetail
  if (pcFilesCleaned) pcFilesCleaned.textContent = '0'
  if (pcMbFreed) pcMbFreed.textContent = '0'
  if (pcIssuesFixed) pcIssuesFixed.textContent = '0'
  if (cleanPcRunBtn) {
    cleanPcRunBtn.classList.remove('processing', 'done')
    cleanPcRunBtn.disabled = false
  }
  if (pcLogFeed) {
    pcLogFeed.innerHTML = `<div class="pc-log scan"><span></span><b>00:00:00</b>${copy.waitingLog}</div>`
  }
}

async function runPcCleanerPreview() {
  if (blockIfProcessingBusy('Clean PC')) return
  const copy = getCleanPcCopy()
  const selectedTargets = pcPendingTargets.length ? pcPendingTargets : getSelectedPcTargets()
  if (!selectedTargets.length) {
    pulsePcTargetsPanel()
    addPcLog('Select at least one cleanup target before scanning.', 'warn')
    appendLog('Clean PC: select at least one cleanup target before scanning.', 'warn')
    return
  }
  if (selectedTargets.length > CLEAN_PC_MAX_TARGETS) {
    addPcLog(`Select up to ${CLEAN_PC_MAX_TARGETS} cleanup targets only.`, 'warn')
    appendLog(`Clean PC: select up to ${CLEAN_PC_MAX_TARGETS} cleanup targets only.`, 'warn')
    return
  }
  if (getPcCooldownRemaining() > 0) {
    addPcLog(`Clean PC cooldown active. Try again in ${formatCountdown(getPcCooldownRemaining())}.`, 'warn')
    return
  }

  state.pcCleanRunning = true
  state.activeProcessLabel = 'Clean PC'
  setPcProgress(0)
  if (pcProgressWrap) {
    pcProgressWrap.classList.remove('complete')
    pcProgressWrap.classList.add('processing')
  }
  if (pcProgressLabel) pcProgressLabel.textContent = copy.cleaning
  if (pcTaskIcon) pcTaskIcon.className = 'pc-task-icon processing'
  if (pcFilesCleaned) pcFilesCleaned.textContent = '0'
  if (pcMbFreed) pcMbFreed.textContent = '0'
  if (pcIssuesFixed) pcIssuesFixed.textContent = '0'
  if (cleanPcRunBtn) {
    cleanPcRunBtn.disabled = true
    cleanPcRunBtn.classList.remove('done')
    cleanPcRunBtn.classList.add('processing')
  }
  if (pcLogFeed) pcLogFeed.innerHTML = ''
  appendLog('Clean PC started. Selected targets will be cleaned safely.', 'info')
  addPcLog(`Loaded ${selectedTargets.length} cleanup target(s).`, 'scan')

  let files = 0
  let mb = 0
  let issues = 0

  for (let i = 0; i < selectedTargets.length; i += 1) {
    const targetId = selectedTargets[i]
    const task = PC_CLEAN_TASKS[targetId] || { title: 'Cleaning selected target', detail: targetId, type: 'clean' }
    if (!state.pcCleanRunning) return
    if (pcTaskTitle) pcTaskTitle.textContent = task.title
    if (pcTaskDetail) pcTaskDetail.textContent = task.detail
    addPcLog(task.title, task.type)

    const start = Math.round((i / selectedTargets.length) * 100)
    const end = Math.round(((i + 1) / selectedTargets.length) * 100)
    for (let p = start; p <= Math.min(end - 4, 96); p += 4) {
      if (!state.pcCleanRunning) return
      setPcProgress(p)
      await sleep(55)
    }

    const res = await window.metaretry?.runCleanPc?.({ targets: [targetId] })
    if (!res?.ok) {
      state.pcCleanRunning = false
      state.activeProcessLabel = ''
      setPcProgress(0)
      if (pcProgressWrap) pcProgressWrap.classList.remove('processing', 'complete')
      if (pcTaskIcon) pcTaskIcon.className = 'pc-task-icon'
      if (cleanPcRunBtn) {
        cleanPcRunBtn.disabled = false
        cleanPcRunBtn.classList.remove('processing', 'done')
      }
      if (pcProgressLabel) pcProgressLabel.textContent = getCleanPcCopy().start
      addPcLog(res?.error || 'Cleanup target failed.', 'warn')
      appendLog(res?.error || 'Clean PC target failed.', 'error')
      return
    }

    const nextFiles = files + Number(res.files || 0)
    const nextMb = Math.round((mb + Number(res.mb || 0)) * 10) / 10
    const nextIssues = issues + Number(res.issues || 0)
    animatePcNumber(pcFilesCleaned, files, nextFiles)
    animatePcNumber(pcMbFreed, mb, nextMb)
    animatePcNumber(pcIssuesFixed, issues, nextIssues)
    files = nextFiles
    mb = nextMb
    issues = nextIssues
    setPcProgress(end)
    addPcLog(`${task.title} complete: ${res.files || 0} item(s), ${res.mb || 0} MB.`, 'clean')
    if (Number(res.skipped || 0) > 0) addPcLog(`${res.skipped} locked item(s) skipped safely.`, 'warn')
    await sleep(180)
  }

  state.pcCleanRunning = false
  state.activeProcessLabel = ''
  setPcProgress(100)
  if (pcProgressWrap) pcProgressWrap.classList.remove('processing')
  if (pcProgressWrap) pcProgressWrap.classList.add('complete')
  if (pcProgressLabel) pcProgressLabel.textContent = copy.complete
  if (pcTaskIcon) pcTaskIcon.className = 'pc-task-icon done'
  if (pcTaskTitle) pcTaskTitle.textContent = getCleanPcCopy().cleanedTitle || (currentLang === 'fr' ? 'Systeme nettoye avec succes' : 'System Cleaned Successfully')
  if (pcTaskDetail) pcTaskDetail.textContent = `${files} files checked - ${mb} MB reclaimable - ${issues} issues reviewed`
  if (cleanPcRunBtn) {
    cleanPcRunBtn.classList.remove('processing')
    cleanPcRunBtn.classList.add('done')
    cleanPcRunBtn.disabled = true
  }
  addPcLog('Final verification complete.', 'clean')
  addPcLog('Clean PC finished successfully.', 'clean')
  appendLog(`Clean PC complete: ${files} items, ${mb} MB freed, ${issues} cleanup action(s).`, 'success')
  showPcCompletePulse()
  startPcCooldown()
  setTimeout(() => {
    if (!cleanPcRunBtn || state.pcCleanRunning) return
    cleanPcRunBtn.classList.remove('done')
    setPcProgress(0)
    if (pcProgressWrap) pcProgressWrap.classList.remove('complete')
  }, 1800)
}

function getCheckRiskTone(result) {
  const fieldsFound = Number(result?.fieldsFound || 0)
  const riskScore = Math.round(Number(result?.riskScore || 0))
  const summary = result?.severitySummary || {}
  const hasSensitiveSeverity = Number(summary.critical || 0) > 0 || Number(summary.high || 0) > 0 || Number(summary.medium || 0) > 0
  if (fieldsFound === 0 || riskScore <= 0) {
    return { tone: 'clean', title: 'Safe', badge: 'Safe', subtitle: 'No sensitive metadata was detected.' }
  }
  if (riskScore <= 5 && !hasSensitiveSeverity) {
    return { tone: 'clean', title: 'Safe', badge: 'Safe', subtitle: 'Only tiny non-sensitive technical signals were detected.' }
  }
  if (riskScore < 40 || String(result?.riskLevel || '').toLowerCase() === 'low') {
    return {
      tone: 'medium',
      title: 'Review Recommended',
      badge: 'Medium',
      subtitle: 'Some metadata-like information exists, but it does not currently look high risk.'
    }
  }
  return {
    tone: 'dirty',
    title: 'Risk Detected',
    badge: 'Risk',
    subtitle: 'Sensitive metadata is present and should be cleaned before upload or reuse.'
  }
}

function switchCheckTab(tabName = 'result') {
  const tabs = {
    result: checkTabResult,
    files: checkTabFiles,
    insights: checkTabInsights
  }
  Object.entries(tabs).forEach(([key, el]) => {
    if (!el) return
    el.classList.toggle('active', key === tabName)
  })
  if (checkResultTabs) {
    checkResultTabs.querySelectorAll('[data-check-tab]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.checkTab === tabName)
    })
  }
}

function updateCheckSummaryCounts(results = []) {
  let safe = 0
  let medium = 0
  let risk = 0
  results.forEach((item) => {
    const tone = getCheckRiskTone(item).tone
    if (tone === 'clean') safe += 1
    else if (tone === 'medium') medium += 1
    else risk += 1
  })
  if (checkSafeCount) checkSafeCount.textContent = String(safe)
  if (checkMediumCount) checkMediumCount.textContent = String(medium)
  if (checkRiskCount) checkRiskCount.textContent = String(risk)
}

function updateCheckInsights(result, results = []) {
  const topAreas = (result?.rankedCategories || []).slice(0, 4).map((entry) => `${entry.category} (${entry.count})`).join(' | ')
  const ignoredInfo = results.reduce((sum, item) => sum + Number(item?.ignoredInformationalFields || 0), 0)
  if (checkInsightSummary) {
    checkInsightSummary.textContent = results.length > 1
      ? `${results.length} files scanned`
      : `${Number(result?.fieldsFound || 0)} fields detected`
  }
  if (checkInsightAreas) checkInsightAreas.textContent = topAreas || 'No high-value risk areas found'
  if (checkInsightPrimary) checkInsightPrimary.textContent = String(result?.primaryIssue || 'No primary issue detected.')
  if (checkInsightNotes) {
    checkInsightNotes.textContent = ignoredInfo > 0
      ? `Ignored ${ignoredInfo} technical field(s) that are structural and not considered harmful metadata.`
      : 'No extra technical noise had to be ignored in this scan.'
  }
}

function applyCheckResult(result) {
  if (!result) return
  const fieldsFound = Number(result.fieldsFound || 0)
  const riskScore = Math.round(result.riskScore || 0)
  const tone = getCheckRiskTone(result)
  const clean = tone.tone === 'clean'
  const dominantLabel = String(result.dominantCategory || '').trim()
  const sampleFields = (result.fields || []).slice(0, 3).map((f) => `${f.group}:${f.name}`).filter(Boolean).join(', ')

  if (checkStateLoading) checkStateLoading.hidden = true
  if (checkStateResult) checkStateResult.hidden = false
  if (checkResultTitle) {
    checkResultTitle.textContent = tone.title
    checkResultTitle.classList.toggle('is-clean', tone.tone === 'clean')
    checkResultTitle.classList.toggle('is-medium', tone.tone === 'medium')
    checkResultTitle.classList.toggle('is-dirty', tone.tone === 'dirty')
  }
  if (checkResultSub) {
    checkResultSub.textContent = clean
      ? 'No hidden metadata fields were detected.'
      : tone.tone === 'medium'
        ? String(result.headline || tone.subtitle)
        : String(result.primaryIssue || result.headline || tone.subtitle)
  }
  if (checkStatusLine) {
    checkStatusLine.textContent = clean
      ? 'No metadata detected.'
      : tone.tone === 'medium'
        ? 'Minor metadata signals detected.'
        : String(result.headline || 'Metadata fields detected.')
  }
  if (checkResultRisk) checkResultRisk.textContent = `${riskScore}%`
  if (checkResultFields) checkResultFields.textContent = String(fieldsFound)
  if (checkResultType) checkResultType.textContent = String(result.fileType || '-')
  if (checkResultSample) checkResultSample.textContent = clean ? '-' : (dominantLabel ? `${dominantLabel} | ${sampleFields || 'metadata present'}` : sampleFields || '-')
  if (checkRiskBadge) {
    checkRiskBadge.textContent = clean ? 'Safe' : `${riskScore}% ${tone.badge}`
    checkRiskBadge.classList.toggle('clean', tone.tone === 'clean')
    checkRiskBadge.classList.toggle('medium', tone.tone === 'medium')
    checkRiskBadge.classList.toggle('dirty', tone.tone === 'dirty')
  }
  updateCheckInsights(result, state.checkMetaResults || [])
}

function renderCheckFlaggedFiles(results) {
  if (!checkFilesWrap || !checkFilesList || !checkFilesCount) return
  const flagged = (results || []).filter((item) => getCheckRiskTone(item).tone !== 'clean')
  checkFilesList.innerHTML = ''
  checkFilesCount.textContent = `${flagged.length} file${flagged.length === 1 ? '' : 's'} flagged`

  if (flagged.length === 0) {
    checkFilesWrap.hidden = true
    return
  }

  checkFilesWrap.hidden = false
  flagged.forEach((item) => {
    const row = document.createElement('div')
    row.className = 'check-file-item'
    const tone = getCheckRiskTone(item)
    const topCategories = (item.rankedCategories || []).slice(0, 2).map((entry) => `${entry.category} (${entry.count})`).join(' | ')
    const sample = topCategories || (item.fields || []).slice(0, 2).map((field) => `${field.group}:${field.name}`).filter(Boolean).join(', ') || 'Metadata detected'
    row.innerHTML = `
      <div class="check-file-main">
        <div class="check-file-name">${baseName(item.filePath || item.fileName || 'Unknown file')}</div>
        <div class="check-file-meta">${sample}</div>
      </div>
      <div class="check-file-risk ${tone.tone}">${tone.tone === 'medium' ? `${Math.round(Number(item.riskScore || 0))}% medium` : `${Math.round(Number(item.riskScore || 0))}% risk`}</div>
    `
    checkFilesList.appendChild(row)
  })
}

async function runCheckMetadata() {
  if (blockIfProcessingBusy('Check Metadata')) return
  if (!window.metaretry?.checkMetadata) {
    appendLog('Check Metadata backend is not available.', 'error')
    return
  }
  if (!state.isConfirmed || state.confirmedPaths.size === 0) {
    appendLog('Check Metadata requires confirmed files. Select in File Panel, then click Confirm.', 'error')
    return
  }

  state.isRunning = true
  state.activeProcessLabel = 'Check Metadata'
  if (checkRunBtn) checkRunBtn.disabled = true
  if (checkMetaNew) checkMetaNew.disabled = true
  const queue = Array.from(state.confirmedPaths)
  resetCheckResults()
  resetCheckOverlay()
  if (checkOverlay) checkOverlay.classList.add('open')
  if (checkStateLoading) checkStateLoading.hidden = false
  if (checkStateResult) checkStateResult.hidden = true

  appendCheckLog(`Starting metadata scan for ${queue.length} file(s).`, 'info')
  appendCheckLog('Deep inspection is enabled: EXIF, XMP, IPTC, GPS, document, software, and device identifiers are being checked.', 'info')
  setCheckStatus('scanning', 'Reading metadata for selected files...')
  renderCheckSteps()
  setCheckStepState(0, 'active')

  const startedAt = Date.now()
  const results = []
  let failed = false

  for (let i = 0; i < queue.length; i += 1) {
    const inputPath = queue[i]
    const name = baseName(inputPath)
    if (checkLoadingFile) checkLoadingFile.textContent = name
    appendCheckLog(`[${i + 1}/${queue.length}] Scanning ${name}`, 'info')
    setCheckStepState(0, 'done')
    setCheckStepState(1, 'active')
    setCheckProgress((i / queue.length) * 100)
    if (queue.length > 1) {
      const elapsed = Date.now() - startedAt
      const avg = elapsed / Math.max(1, i + 1)
      const remaining = queue.length - (i + 1)
      const etaSec = Math.max(1, Math.round((avg * remaining) / 1000))
      setCheckEtaText(remaining > 0 ? `~${etaSec}s remaining` : 'finalizing...')
    } else {
      setCheckEtaText('scanning...')
    }

    try {
      const res = await window.metaretry.checkMetadata({ paths: [inputPath] })
      if (!res?.ok || !Array.isArray(res.results) || !res.results[0]) {
        const errMsg = res?.error || 'Metadata scan failed.'
        appendCheckLog(errMsg, 'error')
        appendLog(errMsg, 'error')
        failed = true
        setCheckStepState(1, 'error')
        setCheckStatus('error', errMsg)
        break
      }
      const result = res.results[0]
      results.push(result)
      const fieldsFound = Number(result.fieldsFound || 0)
      const ignoredInfo = Number(result.ignoredInformationalFields || 0)
      const riskScore = Math.round(result.riskScore || 0)
      const topCategories = (result.rankedCategories || []).slice(0, 3).map((entry) => `${entry.category}=${entry.count}`).join(', ')
      appendCheckLog(`Fields found: ${fieldsFound} | Risk: ${riskScore}% | Level: ${result.riskLevel || 'Unknown'}`, fieldsFound === 0 ? 'success' : 'warn')
      if (ignoredInfo > 0) {
        appendCheckLog(`Ignored ${ignoredInfo} non-sensitive technical field(s).`, 'info')
      }
      if (fieldsFound > 0) {
        appendCheckLog(`Risk areas: ${topCategories || 'generic metadata'}`, 'warn')
        appendCheckLog(`Primary issue: ${result.primaryIssue || 'Sensitive metadata remains in the file.'}`, 'warn')
      } else {
        appendCheckLog('No sensitive metadata blocks were detected in this file.', 'success')
      }
      setCheckStepState(1, 'done')
      setCheckStepState(2, 'active')
      setCheckStepState(2, 'done')
      setCheckStepState(3, 'active')
      setCheckStepState(3, 'done')
      setCheckStepState(4, 'active')
      setCheckStepState(4, 'done')
    } catch (err) {
      const msg = err?.message || String(err)
      appendCheckLog(msg, 'error')
      appendLog(msg, 'error')
      failed = true
      setCheckStepState(1, 'error')
      setCheckStatus('error', msg)
      break
    }
  }

  const duration = Math.max(1, Math.round((Date.now() - startedAt) / 1000))
  if (!failed && results.length > 0) {
    state.checkMetaResults = results.slice()
    const totalFields = results.reduce((sum, r) => sum + Number(r.fieldsFound || 0), 0)
    const maxRisk = results.reduce((max, r) => Math.max(max, Number(r.riskScore || 0)), 0)
    const mergedCategories = {}
    results.forEach((item) => {
      Object.entries(item.categorySummary || {}).forEach(([category, count]) => {
        mergedCategories[category] = (mergedCategories[category] || 0) + Number(count || 0)
      })
    })
    const primary = results[0]
    const rankedMerged = Object.entries(mergedCategories).sort((a, b) => b[1] - a[1]).map(([category, count]) => ({ category, count }))
    const merged = {
      ...primary,
      fieldsFound: totalFields,
      riskScore: maxRisk,
      categorySummary: mergedCategories,
      rankedCategories: rankedMerged,
      dominantCategory: rankedMerged[0]?.category || (totalFields === 0 ? 'clean' : primary.dominantCategory),
      primaryIssue: totalFields === 0
        ? 'No hidden metadata fields were detected.'
        : `Primary exposure areas across scanned files: ${(rankedMerged || []).slice(0, 3).map((entry) => entry.category).join(', ')}.`,
      headline: totalFields === 0
        ? `Scanned ${results.length} file${results.length === 1 ? '' : 's'} and found no metadata.`
        : `Scanned ${results.length} file${results.length === 1 ? '' : 's'} and found ${totalFields} metadata field${totalFields === 1 ? '' : 's'}.`
    }
    state.checkMetaResult = merged
    updateCheckSummaryCounts(results)
    applyCheckResult(merged)
    renderCheckFlaggedFiles(results)
    if (results.length > 1 && checkResultSub) {
      checkResultSub.textContent = `Scanned ${results.length} files in ${duration}s. Showing summary.`
    }
    const clean = totalFields === 0
    setCheckStatus(clean ? 'clean' : 'dirty', clean ? 'No metadata detected.' : 'Metadata fields detected.')
    setCheckProgress(100)
    appendCheckLog(`Scan complete in ${duration}s.`, clean ? 'success' : 'warn')
    if (!clean) {
      const topOverall = (merged.rankedCategories || []).slice(0, 4).map((entry) => `${entry.category}=${entry.count}`).join(', ')
      appendCheckLog(`Summary risk areas: ${topOverall}`, 'warn')
      appendCheckLog(`${results.filter((item) => Number(item.fieldsFound || 0) > 0).length} flagged file(s) still contain metadata. Review them before upload.`, 'warn')
    } else {
      appendCheckLog('All scanned files appear clean based on deep metadata inspection.', 'success')
    }
  }

  if (failed) {
    if (checkStateResult) checkStateResult.hidden = false
    if (checkResultTitle) {
      checkResultTitle.textContent = 'Scan Failed'
      checkResultTitle.classList.remove('is-clean')
      checkResultTitle.classList.add('is-dirty')
    }
    if (checkResultSub) checkResultSub.textContent = 'The scan stopped due to an error. Review the log.'
    setCheckProgress(100)
    appendCheckLog('Scan aborted due to an error.', 'error')
  }

  if (checkStateLoading) checkStateLoading.hidden = true
  if (checkStateResult) checkStateResult.hidden = false
  setCheckEtaText(`done in ${duration}s`)

  if (checkRunBtn) checkRunBtn.disabled = false
  if (checkMetaNew) checkMetaNew.disabled = false
  state.isRunning = false
  state.activeProcessLabel = ''
  updateRunAvailability()
}

function setInputFiles(paths) {
  const unique = Array.from(new Set(paths || []))
  state.inputPaths = unique
  state.selectedPaths = new Set()
  invalidateConfirmState()
  if (state.activeSub === 'check-metadata') resetCheckResults()
  persistAndRenderFilePanel()
  if (state.activeCategory === 'resize') renderResizeReadyFiles()
}

function addInputFiles(paths) {
  const merged = Array.from(new Set([...state.inputPaths, ...(paths || [])]))
  const selected = new Set(state.selectedPaths)
  state.inputPaths = merged
  state.selectedPaths = new Set([...selected].filter((p) => merged.includes(p)))
  invalidateConfirmState()
  if (state.activeSub === 'check-metadata') resetCheckResults()
  persistAndRenderFilePanel()
  if (state.activeCategory === 'resize') renderResizeReadyFiles()
}

function removeSelectedFiles() {
  if (state.selectedPaths.size === 0) return
  state.inputPaths = state.inputPaths.filter((p) => !state.selectedPaths.has(p))
  state.selectedPaths.clear()
  invalidateConfirmState()
  if (state.activeSub === 'check-metadata') resetCheckResults()
  persistAndRenderFilePanel()
  if (state.activeCategory === 'resize') renderResizeReadyFiles()
}

async function pickInputForCurrentMode() {
  if (!window.metaretry?.pickInputFile) {
    appendLog('Input picker API is not available.', 'error')
    setStatus('error')
    return
  }

  const pickerType = state.activeCategory === 'compress'
    ? `compress-${state.compressionType}`
    : state.activeCategory === 'resize'
      ? (state.activeSub === 'resize-video' ? 'compress-video' : 'compress-image')
      : state.activeCategory === 'cleaner'
        ? (state.activeSub === 'check-metadata' ? 'compress-file' : 'clean')
        : `convert-${state.compressMode}`
  const res = await window.metaretry.pickInputFile({ pickerType, mode: state.compressMode, compressionType: state.compressionType })
  if (!res?.ok) {
    if (!res?.canceled) appendLog(res?.error || 'Failed to select files.', 'error')
    return
  }

  const incoming = Array.isArray(res.paths)
    ? res.paths
    : (res.path ? [res.path] : [])
  const valid = []
  let rejected = 0
  incoming.forEach((p) => {
    if (!isValidForCurrentTool(p)) rejected += 1
    else valid.push(p)
  })

  if (rejected > 0) {
    appendLog(`Rejected ${rejected} unsupported file(s).`, 'warn')
    setStatus('error')
  }

  if (valid.length === 0) {
    if (rejected === 0) appendLog('No files selected.', 'warn')
    return
  }

  addInputFiles(valid)
  infoTextEl.textContent = `${state.inputPaths.length} file(s) ready for ${state.activeCategory}.`
  appendLog(`Added ${valid.length} file(s). Total: ${state.inputPaths.length}`, 'success')
  setStatus('ready')
}

async function pickOutputDir() {
  if (!window.metaretry?.pickOutputDir) {
    appendLog('Output picker API is not available.', 'error')
    setStatus('error')
    return
  }

  const res = await window.metaretry.pickOutputDir()
  if (!res?.ok) {
    if (!res?.canceled) appendLog(res?.error || 'Failed to select folder.', 'error')
    return
  }

  state.outputDir = res.path
  persistOutputDir(state.outputDir)
  savePathEl.textContent = `Save to: ${res.path}`
  appendLog(`Selected output folder: ${res.path}`)
  updateRunAvailability()
}

async function runCompress() {
  if (blockIfProcessingBusy('Convert')) return
  if (state.activeCategory !== 'convert') {
    startProcess(0)
    appendLog('This action is only available in Convert category.', 'warn')
    errorStep(0, 'This feature is not wired in current mode.')
    showError('This feature is not wired in current mode.')
    return
  }
  if (state.compressMode === 'image') {
    // Continue into the shared convert runner. It will validate image files and image settings.
  }
  if (state.inputPaths.length === 0) {
    startProcess(0)
    appendLog('Please select at least one input file.', 'error')
    setStatus('error')
    errorStep(0, 'No input files selected.')
    showError('No input files selected.')
    return
  }
  if (state.isConfirmed && state.confirmedPaths.size === 0 && state.selectedPaths.size > 0) {
    state.confirmedPaths = new Set(state.selectedPaths)
    appendLog('Recovered confirmed selection from current panel selection.', 'info')
    updateRunAvailability()
  }
  if (!state.isConfirmed || state.confirmedPaths.size === 0) {
    startProcess(0)
    appendLog('Please select file(s) in panel and click Confirm first.', 'error')
    setStatus('error')
    errorStep(1, 'No confirmed files.')
    showError('No confirmed files.')
    return
  }
  if (!state.outputDir) {
    startProcess(0)
    appendLog('Please select output folder first.', 'error')
    setStatus('error')
    errorStep(1, 'Output folder is missing.')
    showError('Output folder is missing.')
    return
  }
  if (isConvertFormatMissing()) {
    openConvertFormatRequiredDialog(state.compressMode)
    setStatus('error')
    return
  }
  if (state.compressMode === 'mp3' && !isAudioOutputFormatAvailable(getSelectedAudioOutputFormat())) {
    openConvertFormatRequiredDialog('mp3')
    appendLog(`Selected audio format is not supported by the current FFmpeg build: ${getAudioOutputFormatLabel(getSelectedAudioOutputFormat())}`, 'error')
    setStatus('error')
    return
  }
  if (state.compressMode === 'mp4' && !isVideoOutputFormatAvailable(getSelectedVideoOutputFormat())) {
    openConvertFormatRequiredDialog('mp4')
    appendLog(`Selected video format is not supported by the current FFmpeg build: ${getSelectedVideoOutputFormat().toUpperCase()}`, 'error')
    setStatus('error')
    return
  }
  if (state.compressMode === 'image' && getSelectedImageOutputFormat() === 'empty') {
    openConvertFormatRequiredDialog('image')
    setStatus('error')
    return
  }
  if (state.compressMode === 'image' && !isImageOutputFormatAvailable(getSelectedImageOutputFormat())) {
    openConvertFormatRequiredDialog('image')
    appendLog(`Selected image format is not supported by the current FFmpeg build: ${getSelectedImageOutputFormat().toUpperCase()}`, 'error')
    setStatus('error')
    return
  }
  if (!window.metaretry?.runCompress) {
    startProcess(0)
    appendLog('Convert API is not available.', 'error')
    setStatus('error')
    errorStep(0, 'Conversion API unavailable.')
    showError('Conversion API unavailable.')
    return
  }

  state.isRunning = true
  state.activeProcessLabel = 'Convert'
  runBtn.disabled = true
  setStatus('processing')

  const queue = state.inputPaths.filter((p) => state.confirmedPaths.has(p))
  const isBatch = queue.length > 1
  const stamp = new Date().toISOString().replace(/[-:T]/g, '').slice(0, 14)
  const targetFormat = state.compressMode === 'image'
    ? getSelectedImageOutputFormat()
    : state.compressMode === 'mp3'
      ? getSelectedAudioOutputFormat()
      : getSelectedVideoOutputFormat()
  const batchFolderName = isBatch ? `Metaretry_Convert_${targetFormat.toUpperCase()}_${stamp}` : ''
  startProcess(queue.length)

  appendLog(`Starting ${targetFormat.toUpperCase()} conversion for ${queue.length} file(s)...`)
  if (isBatch) {
    appendLog(`Batch mode: outputs will be saved inside folder "${batchFolderName}"`, 'info')
  }
  completeStep(0)
  activateStep(1)
  procSubtitleEl.textContent = '// scanning selected files...'
  setProgress(10)
  setEtaText('estimating...')

  let successCount = 0
  let failCount = 0

  for (let i = 0; i < queue.length; i += 1) {
    if (state.processCancelRequested) {
      appendLog('Process cancelled by user.', 'warn')
      break
    }
    const inputPath = queue[i]
    const name = baseName(inputPath)
    if (i === 0) {
      completeStep(1)
      activateStep(2)
    }
    procSubtitleEl.textContent = `// [${i + 1}/${queue.length}] converting ${name}`
    appendLog(`[${i + 1}/${queue.length}] Processing: ${name}`)

    try {
      const result = await window.metaretry.runCompress({
        mode: state.compressMode,
        inputPath,
        outputDir: state.outputDir,
        outputSubdir: batchFolderName,
        settings: getConvertSettingsForMode()
      })
      if (result?.canceled) {
        state.processCancelRequested = true
        appendLog(`Stopped: ${name}. Active processing was terminated by user.`, 'warn')
        errorStep(state.processIndex, 'Processing stopped by user.')
        showError('Processing stopped by user.')
        break
      }
      if (result?.ok) {
        successCount += 1
        state.completedFiles += 1
        updateRealProgress()
        appendLog(`Done: ${result.outputPath}`, 'success')
      } else {
        failCount += 1
        const msg = result?.error || 'Unknown error'
        appendLog(`Failed: ${name} - ${msg}`, 'error')
        errorStep(state.processIndex, msg)
        if (result?.stderr) appendLog(String(result.stderr).trim().slice(-220), 'warn')
        showError(msg)
        break
      }
    } catch (err) {
      failCount += 1
      const msg = err?.message || String(err)
      appendLog(`Failed: ${name} - ${msg}`, 'error')
      errorStep(state.processIndex, msg)
      showError(msg)
      break
    }
  }

  const wasCancelled = state.processCancelRequested
  const hasError = failCount > 0
  if (!hasError && !wasCancelled) {
    completeStep(2)
    activateStep(3)
    procSubtitleEl.textContent = '// finalizing outputs...'
    setProgress(94)
    completeStep(3)
    activateStep(4)
    procSubtitleEl.textContent = '// verifying integrity...'
    setProgress(98)
    completeStep(4)
    setProgress(100)
  }
  if (wasCancelled) {
    appendLog('Convert stopped by user. The interrupted file may be incomplete.', 'warn')
    setStatus('ready')
  } else {
    appendLog(`Convert finished. Success: ${successCount}, Failed: ${failCount}`, hasError ? 'warn' : 'success')
    setStatus(hasError ? 'error' : 'ready')
    if (!hasError) showSuccess()
  }
  runBtn.disabled = false
  state.isRunning = false
  state.activeProcessLabel = ''
  state.processStopPending = false
  updateRunAvailability()
}

async function runCompressionTask() {
  if (blockIfProcessingBusy('Compress')) return
  if (state.activeCategory !== 'compress') {
    startProcess(0)
    appendLog('This action is only available in Compress category.', 'warn')
    errorStep(0, 'This feature is not wired in current mode.')
    showError('This feature is not wired in current mode.')
    return
  }
  if (state.inputPaths.length === 0) {
    startProcess(0)
    appendLog('Please select at least one input file.', 'error')
    setStatus('error')
    errorStep(0, 'No input files selected.')
    showError('No input files selected.')
    return
  }
  if (!state.isConfirmed || state.confirmedPaths.size === 0) {
    startProcess(0)
    appendLog('Please select file(s) in panel and click Confirm first.', 'error')
    setStatus('error')
    errorStep(1, 'No confirmed files.')
    showError('No confirmed files.')
    return
  }
  if (!state.outputDir) {
    startProcess(0)
    appendLog('Please select output folder first.', 'error')
    setStatus('error')
    errorStep(1, 'Output folder is missing.')
    showError('Output folder is missing.')
    return
  }
  if (!window.metaretry?.runCompress) {
    startProcess(0)
    appendLog('Compression API is not available.', 'error')
    setStatus('error')
    errorStep(0, 'Compression API unavailable.')
    showError('Compression API unavailable.')
    return
  }

  state.isRunning = true
  state.activeProcessLabel = 'Compress'
  runBtn.disabled = true
  setStatus('processing')

  const queue = state.inputPaths.filter((p) => state.confirmedPaths.has(p))
  const isBatch = queue.length > 1
  const stamp = new Date().toISOString().replace(/[-:T]/g, '').slice(0, 14)
  const batchFolderName = isBatch ? `Metaretry_Compress_${state.compressionType.toUpperCase()}_${stamp}` : ''
  startProcess(queue.length)

  appendLog(`Starting ${getCompressionTypeLabel()} for ${queue.length} file(s)...`)
  if (isBatch) appendLog(`Batch mode enabled. Output folder: ${batchFolderName}`, 'info')
  completeStep(0)
  activateStep(1)
  procSubtitleEl.textContent = '// scanning selected files...'
  setProgress(10)
  setEtaText('estimating...')

  let successCount = 0
  let failCount = 0
  const taskSettings = { ...getCompressionSettingsForCurrentType() }

  for (let i = 0; i < queue.length; i += 1) {
    if (state.processCancelRequested) {
      appendLog('Process cancelled by user.', 'warn')
      break
    }
    const inputPath = queue[i]
    const name = baseName(inputPath)
    if (i === 0) {
      completeStep(1)
      activateStep(2)
    }
    procSubtitleEl.textContent = `// [${i + 1}/${queue.length}] compressing ${name}`
    appendLog(`[${i + 1}/${queue.length}] Processing: ${name}`)

    try {
      const result = await window.metaretry.runCompress({
        jobType: `compress-${state.compressionType}`,
        inputPath,
        outputDir: state.outputDir,
        outputSubdir: batchFolderName,
        settings: taskSettings
      })
      if (result?.canceled) {
        state.processCancelRequested = true
        appendLog(`Stopped: ${name}. Active processing was terminated by user.`, 'warn')
        errorStep(state.processIndex, 'Processing stopped by user.')
        showError('Processing stopped by user.')
        break
      }
      if (result?.ok) {
        successCount += 1
        state.completedFiles += 1
        updateRealProgress()
        appendLog(`Done: ${result.outputPath}`, 'success')
      } else {
        failCount += 1
        const msg = result?.error || 'Unknown error'
        appendLog(`Failed: ${name} - ${msg}`, 'error')
        errorStep(state.processIndex, msg)
        if (result?.stderr) appendLog(String(result.stderr).trim().slice(-220), 'warn')
        showError(msg)
        break
      }
    } catch (err) {
      failCount += 1
      const msg = err?.message || String(err)
      appendLog(`Failed: ${name} - ${msg}`, 'error')
      errorStep(state.processIndex, msg)
      showError(msg)
      break
    }
  }

  const wasCancelled = state.processCancelRequested
  const hasError = failCount > 0
  if (!hasError && !wasCancelled) {
    completeStep(2)
    activateStep(3)
    procSubtitleEl.textContent = '// finalizing outputs...'
    setProgress(94)
    completeStep(3)
    activateStep(4)
    procSubtitleEl.textContent = '// verifying integrity...'
    setProgress(98)
    completeStep(4)
    setProgress(100)
  }
  if (wasCancelled) {
    appendLog('Compression stopped by user. The interrupted file may be incomplete.', 'warn')
    setStatus('ready')
  } else {
    appendLog(`Compression finished. Success: ${successCount}, Failed: ${failCount}`, hasError ? 'warn' : 'success')
    setStatus(hasError ? 'error' : 'ready')
    if (!hasError) showSuccess()
  }
  runBtn.disabled = false
  state.isRunning = false
  state.activeProcessLabel = ''
  state.processStopPending = false
  updateRunAvailability()
}

function runResizePlaceholder() {
  if (blockIfProcessingBusy('Resize')) return
  if (state.activeCategory !== 'resize') return
  if (state.inputPaths.length === 0) {
    startProcess(0)
    appendLog('Please select at least one file for Resize.', 'error')
    setStatus('error')
    errorStep(0, 'No input files selected.')
    showError('No input files selected.')
    return
  }
  if (!state.isConfirmed || state.confirmedPaths.size === 0) {
    startProcess(0)
    appendLog('Please select file(s) in panel and click Confirm first.', 'error')
    setStatus('error')
    errorStep(1, 'No confirmed files.')
    showError('No confirmed files.')
    return
  }
  if (!state.outputDir) {
    startProcess(0)
    appendLog('Please select output folder first.', 'error')
    setStatus('error')
    errorStep(1, 'Output folder is missing.')
    showError('Output folder is missing.')
    return
  }

  const label = state.activeSub === 'resize-video'
    ? getLangPack(currentLang).sidebar.resizeVideo
    : getLangPack(currentLang).sidebar.resizeImage
  startProcess(state.confirmedPaths.size)
  appendLog(`${label} is prepared, but resize processing settings/backend are not wired yet.`, 'warn')
  setStatus('error')
  errorStep(0, 'Resize backend is not wired yet.')
  showError('Resize backend is not wired yet.')
}

function loadResizeHistory() {
  try {
    const parsed = JSON.parse(localStorage.getItem(RESIZE_HISTORY_KEY) || '[]')
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveResizeHistory() {
  try {
    localStorage.setItem(RESIZE_HISTORY_KEY, JSON.stringify(state.resizeHistory.slice(0, 200)))
  } catch { }
}

function loadResizeSettings() {
  try {
    const parsed = JSON.parse(localStorage.getItem(RESIZE_SETTINGS_KEY) || '{}')
    if (!parsed || typeof parsed !== 'object') return null
    const width = Math.max(120, Math.min(7680, Number.parseInt(String(parsed.width || '1080'), 10) || 1080))
    const height = Math.max(120, Math.min(7680, Number.parseInt(String(parsed.height || '1920'), 10) || 1920))
    const fit = ['contain', 'cover', 'stretch'].includes(String(parsed.fit || '')) ? String(parsed.fit) : 'contain'
    const quality = ['high', 'balanced', 'small'].includes(String(parsed.quality || '')) ? String(parsed.quality) : 'balanced'
    return {
      mode: ['video', 'image'].includes(String(parsed.mode || '')) ? String(parsed.mode) : getResizeModeKey(),
      width,
      height,
      fit,
      quality,
      presetKey: String(parsed.presetKey || 'manual'),
      outputDir: String(parsed.outputDir || '').trim()
    }
  } catch {
    return null
  }
}

function saveResizeSettings() {
  try {
    const settings = getResizeSettings()
    localStorage.setItem(RESIZE_SETTINGS_KEY, JSON.stringify({
      mode: getResizeModeKey(),
      width: settings.width,
      height: settings.height,
      fit: settings.fit,
      quality: settings.quality,
      presetKey: settings.presetKey,
      outputDir: state.outputDir || ''
    }))
  } catch { }
}

function getResizeSettings() {
  const width = Math.max(120, Math.min(7680, Number.parseInt(String(resizeWidth?.value || '1080'), 10) || 1080))
  const height = Math.max(120, Math.min(7680, Number.parseInt(String(resizeHeight?.value || '1920'), 10) || 1920))
  const fit = ['contain', 'cover', 'stretch'].includes(resizeFit?.value) ? resizeFit.value : 'contain'
  const quality = ['high', 'balanced', 'small'].includes(resizeQuality?.value) ? resizeQuality.value : 'balanced'
  const activePreset = resizePresetGrid?.querySelector('.rv-preset.active')
  return {
    width,
    height,
    fit,
    quality,
    presetKey: activePreset?.dataset.key || 'manual',
    presetLabel: activePreset ? `${activePreset.querySelector('span')?.textContent || 'Manual'} ${activePreset.querySelector('b')?.textContent || ''}`.trim() : 'Manual'
  }
}

function updateResizeSummary() {
  const settings = getResizeSettings()
  if (resizeCurrentSummary) {
    resizeCurrentSummary.textContent = `${settings.presetLabel} - ${settings.width} x ${settings.height} - ${settings.fit} - ${settings.quality}`
  }
}

function normalizeResizeDimensionInput(el, fallback = 1080) {
  if (!el) return fallback
  const digits = String(el.value || '').replace(/[^\d]/g, '')
  if (!digits) {
    el.value = String(fallback)
    return fallback
  }
  const clamped = Math.max(120, Math.min(7680, Number.parseInt(digits, 10) || fallback))
  el.value = String(clamped)
  return clamped
}

function getResizeSettingsSnapshot() {
  const settings = getResizeSettings()
  return JSON.stringify({
    mode: getResizeModeKey(),
    width: settings.width,
    height: settings.height,
    fit: settings.fit,
    quality: settings.quality,
    presetKey: settings.presetKey,
    outputDir: state.outputDir || ''
  })
}

function updateResizeApplyState() {
  if (!resizeSettingsApply) return
  resizeSettingsApply.disabled = getResizeSettingsSnapshot() === resizeSettingsSnapshot
}

function restoreResizeSettingsFromSnapshot(snapshotText = '') {
  let parsed = null
  try {
    parsed = JSON.parse(String(snapshotText || '{}'))
  } catch {
    parsed = null
  }
  if (!parsed || typeof parsed !== 'object') return
  if (resizeWidth) resizeWidth.value = String(parsed.width || 1080)
  if (resizeHeight) resizeHeight.value = String(parsed.height || 1920)
  if (resizeFit) resizeFit.value = ['contain', 'cover', 'stretch'].includes(parsed.fit) ? parsed.fit : 'contain'
  if (resizeQuality) resizeQuality.value = ['high', 'balanced', 'small'].includes(parsed.quality) ? parsed.quality : 'balanced'
  if (resizeFit) renderCustomSelect(resizeFit)
  if (resizeQuality) renderCustomSelect(resizeQuality)
  if (resizePresetGrid) {
    let matched = false
    resizePresetGrid.querySelectorAll('.rv-preset').forEach((btn) => {
      const isActive = String(btn.dataset.key || '') === String(parsed.presetKey || '')
      btn.classList.toggle('active', isActive)
      if (isActive) matched = true
    })
    if (!matched) {
      resizePresetGrid.querySelectorAll('.rv-preset').forEach((btn) => btn.classList.remove('active'))
      if (resizePresetLabel) resizePresetLabel.textContent = 'Manual size'
    } else {
      const active = resizePresetGrid.querySelector('.rv-preset.active')
      if (resizePresetLabel && active) {
        resizePresetLabel.textContent = `${active.querySelector('span')?.textContent || ''} ${active.querySelector('b')?.textContent || ''}`.trim()
      }
    }
  }
  state.outputDir = String(parsed.outputDir || '').trim()
  saveOutputDir()
  renderResizeReadyFiles()
  updateResizeSummary()
}

function openResizeSettings() {
  if (!resizeSettingsOverlay) return
  updateResizeSummary()
  resizeSettingsSnapshot = getResizeSettingsSnapshot()
  updateResizeApplyState()
  if (resizeSettingsSavePath) resizeSettingsSavePath.textContent = state.outputDir ? `Save to: ${state.outputDir}` : 'Save to: not selected'
  resizeSettingsOverlay.classList.add('open')
}

function closeResizeSettings() {
  resizeSettingsOverlay?.classList.remove('open')
}

function openResizeUnsavedDialog() {
  resizeUnsavedOverlay?.classList.add('open')
}

function closeResizeUnsavedDialog() {
  resizeUnsavedOverlay?.classList.remove('open')
}

function requestCloseResizeSettings() {
  if (getResizeSettingsSnapshot() !== resizeSettingsSnapshot) {
    openResizeUnsavedDialog()
    return
  }
  closeResizeSettings()
}

function discardResizeSettingsChanges() {
  try {
    restoreResizeSettingsFromSnapshot(resizeSettingsSnapshot)
  } catch (error) {
    appendLog(`Resize settings discard fallback: ${error?.message || error}`, 'warn')
  }
  closeResizeUnsavedDialog()
  closeResizeSettings()
}

function applyResizeSettingsAndClose() {
  normalizeResizeDimensionInput(resizeWidth, 1080)
  normalizeResizeDimensionInput(resizeHeight, 1920)
  updateResizeSummary()
  saveResizeSettings()
  resizeSettingsSnapshot = getResizeSettingsSnapshot()
  updateResizeApplyState()
  addResizeLog(`Resize settings applied: ${resizeCurrentSummary?.textContent || 'manual mode'}`, 'info')
  closeResizeUnsavedDialog()
  closeResizeSettings()
}

function addResizeLog(message, type = 'info') {
  if (!resizeConsoleBody) return
  const line = document.createElement('div')
  line.className = `rv-console-line ${type}`
  line.innerHTML = `<span>${new Date().toTimeString().slice(0, 8)}</span><b>${message}</b>`
  resizeConsoleBody.prepend(line)
  while (resizeConsoleBody.children.length > 80) {
    resizeConsoleBody.lastElementChild?.remove()
  }
}

function renderResizeReadyFiles() {
  if (!resizeReadyList || !resizeReadyCount) return
  const isVideo = isResizeVideoMode()
  if (resizeSettingsSavePath) resizeSettingsSavePath.textContent = state.outputDir ? `Save to: ${state.outputDir}` : 'Save to: not selected'
  const files = Array.from(state.inputPaths || [])
  const validReadyPaths = new Set(files)
  state.resizeReadySelectedPaths = new Set([...state.resizeReadySelectedPaths].filter((item) => validReadyPaths.has(item)))
  resizeReadyList.innerHTML = ''
  resizeReadyCount.textContent = files.length
    ? `${files.length} ${isVideo ? 'video' : 'image'}${files.length === 1 ? '' : 's'} ready.`
    : (isVideo ? 'Select videos to prepare the resize queue.' : 'Select images to prepare the resize queue.')
  files.forEach((filePath) => {
    const row = document.createElement('div')
    const selected = state.resizeReadySelectedPaths.has(filePath)
    row.className = `rv-file-row ${selected ? 'selected' : ''}`
    row.innerHTML = `
      <button class="rv-item-check" data-rv-ready-select="${encodeURIComponent(filePath)}" type="button"></button>
      <div class="rv-file-main">
        <b>${baseName(filePath)}</b>
      </div>
      <span class="rv-file-meta">${getFileExt(filePath).replace('.', '').toUpperCase() || (isVideo ? 'VIDEO' : 'IMAGE')}</span>
      <button class="rv-mini-btn danger" data-rv-ready-delete="${encodeURIComponent(filePath)}" type="button">Delete</button>
    `
    resizeReadyList.appendChild(row)
  })
}

function renderResizeOutputs() {
  if (!resizeOutputList || !resizeOutputEmpty) return
  resizeOutputList.innerHTML = ''
  resizeOutputEmpty.hidden = state.resizeOutputs.length > 0
  state.resizeOutputs.forEach((item) => {
    const row = document.createElement('div')
    row.className = 'rv-output-row'
    row.innerHTML = `
      <div><b>${item.name}</b><span>${item.width}x${item.height} - ${item.fit} - ${item.presetLabel}</span></div>
      <div class="rv-row-actions">
        <button type="button" data-rv-details="${item.id}">Details</button>
        <button type="button" data-rv-show="${item.storePath || item.path}">Show</button>
      </div>
    `
    resizeOutputList.appendChild(row)
  })
}

function renderResizeHistory() {
  if (!resizeHistoryList || !resizeHistoryEmpty) return
  const validHistoryIds = new Set(state.resizeHistory.map((item) => String(item.id)))
  state.resizeHistorySelectedIds = new Set([...state.resizeHistorySelectedIds].filter((id) => validHistoryIds.has(String(id))))
  resizeHistoryList.innerHTML = ''
  resizeHistoryEmpty.hidden = state.resizeHistory.length > 0
  state.resizeHistory.forEach((item) => {
    const row = document.createElement('div')
    row.className = `dl-item history resize-history ${state.resizeHistorySelectedIds.has(String(item.id)) ? 'selected' : ''}`
    row.innerHTML = `
      <button class="dl-item-check" data-rv-hist-select="${item.id}" type="button"></button>
      <div class="dl-item-thumb"><svg viewBox="0 0 24 24"><path d="M4 5h16v14H4zM8 9h8M8 13h5" fill="none" stroke="currentColor" stroke-width="1.5"/></svg></div>
      <div class="dl-item-main"><b>${item.name}</b><span>${item.width}x${item.height} - ${item.presetLabel}</span></div>
      <div class="rv-history-actions">
        <button class="dl-row-btn" data-rv-details="${item.id}" type="button">Details</button>
        <button class="dl-row-btn" data-rv-restore="${item.id}" type="button">Download</button>
        <button class="dl-row-btn" data-rv-show="${item.storePath || item.path}" type="button">Show</button>
      </div>
    `
    resizeHistoryList.appendChild(row)
  })
}

function selectResizeReadyItem(pathValue) {
  const filePath = decodeURIComponent(String(pathValue || ''))
  if (!filePath) return
  if (state.resizeReadySelectedPaths.has(filePath)) state.resizeReadySelectedPaths.delete(filePath)
  else state.resizeReadySelectedPaths.add(filePath)
  renderResizeReadyFiles()
}

function selectAllResizeReadyItems() {
  const files = Array.from(state.inputPaths || [])
  if (!files.length) {
    addResizeLog('No ready files available to select.', 'warn')
    return
  }
  const allSelected = files.every((filePath) => state.resizeReadySelectedPaths.has(filePath))
  if (allSelected) state.resizeReadySelectedPaths.clear()
  else files.forEach((filePath) => state.resizeReadySelectedPaths.add(filePath))
  renderResizeReadyFiles()
  addResizeLog(allSelected ? 'Ready-file selection cleared.' : `Selected ${state.resizeReadySelectedPaths.size} ready file(s).`, 'info')
}

function removeResizeReadyByPaths(paths = []) {
  const removeSet = new Set(paths.filter(Boolean).map((item) => decodeURIComponent(String(item))))
  if (!removeSet.size) return
  state.inputPaths = state.inputPaths.filter((filePath) => !removeSet.has(filePath))
  state.selectedPaths = new Set([...state.selectedPaths].filter((filePath) => !removeSet.has(filePath)))
  state.confirmedPaths = new Set([...state.confirmedPaths].filter((filePath) => !removeSet.has(filePath)))
  state.resizeReadySelectedPaths = new Set([...state.resizeReadySelectedPaths].filter((filePath) => !removeSet.has(filePath)))
  state.lastConfirmedCount = state.confirmedPaths.size
  saveCurrentFilePanelState()
  renderFilePanel()
  renderResizeReadyFiles()
  updateRunAvailability()
  addResizeLog(`Removed ${removeSet.size} file(s) from ready queue.`, 'warn')
}

function removeSelectedResizeReadyItems() {
  if (!state.resizeReadySelectedPaths.size) {
    addResizeLog('Select ready files first.', 'warn')
    return
  }
  removeResizeReadyByPaths(Array.from(state.resizeReadySelectedPaths))
}

function selectResizeHistoryItem(id) {
  if (!id) return
  const key = String(id)
  if (state.resizeHistorySelectedIds.has(key)) state.resizeHistorySelectedIds.delete(key)
  else state.resizeHistorySelectedIds.add(key)
  renderResizeHistory()
}

function selectAllResizeHistoryItems() {
  if (!state.resizeHistory.length) {
    addResizeLog('Resize history is empty.', 'warn')
    return
  }
  const allSelected = state.resizeHistory.every((item) => state.resizeHistorySelectedIds.has(String(item.id)))
  if (allSelected) state.resizeHistorySelectedIds.clear()
  else state.resizeHistory.forEach((item) => state.resizeHistorySelectedIds.add(String(item.id)))
  renderResizeHistory()
}

async function removeSelectedResizeHistoryItems() {
  if (!state.resizeHistorySelectedIds.size) return
  const count = state.resizeHistorySelectedIds.size
  const ok = window.confirm(`Remove ${count} resize history item${count === 1 ? '' : 's'} from Metaretry history?`)
  if (!ok) return

  const removed = state.resizeHistory.filter((item) => state.resizeHistorySelectedIds.has(String(item.id)))
  for (const item of removed) {
    if (item?.storePath && window.metaretry?.deletePath) {
      try { await window.metaretry.deletePath(item.storePath) } catch {}
    }
  }

  state.resizeHistory = state.resizeHistory.filter((item) => !state.resizeHistorySelectedIds.has(String(item.id)))
  state.resizeOutputs = state.resizeOutputs.filter((item) => !state.resizeHistorySelectedIds.has(String(item.id)))
  state.resizeHistorySelectedIds.clear()
  saveResizeHistory()
  renderResizeHistory()
  renderResizeOutputs()
  addResizeLog(`Removed ${count} resize history item${count === 1 ? '' : 's'}.`, 'warn')
}

function findResizeItem(id) {
  return [...state.resizeOutputs, ...state.resizeHistory].find((item) => String(item.id) === String(id))
}

function showResizeDetails(item) {
  if (!item || !resizeDetailsOverlay || !resizeDetailsBody) return
  if (resizeDetailsTitle) resizeDetailsTitle.textContent = item.name || 'Resize details'
  if (resizeDetailsSub) resizeDetailsSub.textContent = item.savedAt ? `Saved ${new Date(item.savedAt).toLocaleString()}` : 'Latest resize output.'
  const rows = [
    ['Original file', item.sourceName || 'Unknown'],
    ['Original size', formatBytes(item.inputSize)],
    ['Output size', formatBytes(item.outputSize)],
    ['Before dimensions', item.beforeDimensions || 'source'],
    ['After dimensions', `${item.width} x ${item.height}`],
    ['Fit mode', item.fit || 'contain'],
    ['Quality', item.quality || 'balanced'],
    ['Preset', item.presetLabel || 'Manual']
  ]
  resizeDetailsBody.innerHTML = rows.map(([label, value]) => `
    <div class="resize-detail-item"><span>${label}</span><b>${value}</b></div>
  `).join('')
  resizeDetailsOverlay.classList.add('open')
}

async function runResizeVideoTask() {
  const isVideo = isResizeVideoMode()
  const toolLabel = isVideo ? 'Resize Video' : 'Resize Image'
  if (blockIfProcessingBusy(toolLabel)) return
  if (state.activeCategory !== 'resize') {
    return
  }
  const resizeRunner = isVideo ? window.metaretry?.resizeVideo : window.metaretry?.resizeImage
  if (!resizeRunner) {
    appendLog('Resize backend is not available in preload.', 'error')
    return
  }
  const queue = Array.from(state.inputPaths || [])
  if (queue.length === 0) {
    appendLog(`Select ${isVideo ? 'video' : 'image'} file(s) before running ${toolLabel}.`, 'warn')
    return
  }
  if (!state.outputDir) {
    appendLog(`Select output folder before running ${toolLabel}.`, 'warn')
    return
  }
  const expectedKind = isVideo ? 'video' : 'image'
  const invalid = queue.filter((filePath) => getInputKind(filePath) !== expectedKind)
  if (invalid.length) {
    appendLog(`${toolLabel} accepts ${expectedKind} files only. Remove ${invalid.length} non-${expectedKind} file(s).`, 'error')
    return
  }

  const settings = getResizeSettings()
  state.isRunning = true
  state.activeProcessLabel = toolLabel
  if (resizeRunBtn) resizeRunBtn.disabled = true
  startProcess(queue.length)
  appendLog(`${toolLabel} started: ${queue.length} file(s), ${settings.width}x${settings.height}, ${settings.fit}.`, 'info')
  addResizeLog(`Started ${queue.length} ${isVideo ? 'video' : 'image'} resize job(s).`, 'info')
  setStatus('working')

  let success = 0
  let failed = 0
  const created = []
  for (let i = 0; i < queue.length; i += 1) {
    const inputPath = queue[i]
    const name = baseName(inputPath)
    setProgress(Math.round((i / queue.length) * 95))
    activateStep(Math.min(2, i))
    if (procSubtitleEl) procSubtitleEl.textContent = `// [${i + 1}/${queue.length}] resizing ${name}`
    try {
      const res = await resizeRunner({
        inputPath,
        outputDir: state.outputDir,
        settings
      })
      if (!res?.ok) {
        failed += 1
        appendLog(`Resize failed: ${name} - ${res?.error || 'Unknown error.'}`, 'error')
        addResizeLog(`Failed: ${name} - ${res?.error || 'Unknown error.'}`, 'error')
        continue
      }
      success += 1
      const item = {
        id: `${Date.now()}-${i}`,
        name: baseName(res.outputPath),
        path: res.outputPath,
        storePath: res.storePath || '',
        sourceName: name,
        inputSize: res.inputSize || 0,
        outputSize: res.outputSize || 0,
        beforeDimensions: 'source',
        width: settings.width,
        height: settings.height,
        fit: settings.fit,
        quality: settings.quality,
        presetLabel: settings.presetLabel,
        savedAt: new Date().toISOString()
      }
      created.push(item)
      appendLog(`Resized (${isVideo ? 'video' : 'image'}): ${name} -> ${item.name}`, 'success')
      addResizeLog(`Success: ${name} -> ${item.width}x${item.height}.`, 'success')
    } catch (error) {
      failed += 1
      appendLog(`Resize crashed: ${name} - ${error?.message || error}`, 'error')
      addResizeLog(`Error: ${name} - ${error?.message || error}`, 'error')
    }
  }

  state.resizeOutputs.unshift(...created)
  state.resizeOutputs = state.resizeOutputs.slice(0, 50)
  state.resizeHistory.unshift(...created)
  state.resizeHistory = state.resizeHistory.slice(0, 200)
  saveResizeHistory()
  renderResizeOutputs()
  renderResizeHistory()
  setProgress(100)
  if (failed > 0) {
    setStatus('error')
    showError(`${toolLabel} finished with ${failed} failed file(s).`)
    appendLog(`${toolLabel} finished. Success: ${success}, Failed: ${failed}`, 'warn')
    addResizeLog(`Finished with warnings. Success: ${success}, Failed: ${failed}.`, 'warn')
  } else {
    setStatus('ready')
    showSuccess()
    appendLog(`${toolLabel} complete. Success: ${success}, Failed: ${failed}`, 'success')
    addResizeLog(`Completed successfully. ${success} output file(s) ready.`, 'success')
  }
  state.isRunning = false
  state.activeProcessLabel = ''
  if (resizeRunBtn) resizeRunBtn.disabled = false
  updateRunAvailability()
}

function resetCompressState() {
  state.inputPaths = []
  state.selectedPaths.clear()
  state.confirmedPaths.clear()
  state.isConfirmed = false
  state.lastConfirmedCount = 0
  saveCurrentFilePanelState()
  renderFilePanel()
  updateRunAvailability()
}

function updateCategoryUI(category, subLabel = null) {
  const meta = categoryMeta[category]
  if (!meta) return
  const ui = getUiCopy(currentLang)
  state.activeCategory = category
  syncWorkspaceModeFromSub(category, subLabel)
  featureTitle.textContent = meta.title
  featureHint.textContent = meta.hint
  runBtn.textContent = meta.action
  optionsBtn.textContent = getCategorySettingLabel(category)

  const isCheckMeta = category === 'cleaner' && state.activeSub === 'check-metadata'
  const isCleanPc = category === 'cleaner' && state.activeSub === 'clean-pc'
  const isDownload = category === 'download'
  const isResize = category === 'resize'
  setCheckMetadataMode(false)
  setCleanPcMode(false)
  setDownloadMode(false)
  setResizeMode(false)
  if (isCheckMeta) setCheckMetadataMode(true)
  else if (isCleanPc) setCleanPcMode(true)
  else if (isDownload) setDownloadMode(true)
  else if (isResize) setResizeMode(true)
  loadCurrentFilePanelState()
  renderFilePanel()
  renderCheckFileChips()
  if (isResize) {
    renderResizeReadyFiles()
    updateResizeSummary()
  }

  const sidebarLabels = {
    cleaner: getLangPack(currentLang).sidebar.cleaner,
    compress: getLangPack(currentLang).sidebar.compress,
    convert: getLangPack(currentLang).sidebar.convert,
    resize: getLangPack(currentLang).sidebar.resize,
    download: getLangPack(currentLang).sidebar.download,
    advance: getLangPack(currentLang).sidebar.advance
  }
  const mainLabel = sidebarLabels[category] || category
  breadcrumb.textContent = subLabel ? `${mainLabel} / ${subLabel}` : mainLabel

  showCompressModeRow(false)

  if (category === 'convert') {
    if (subLabel) {
      const lower = subLabel.toLowerCase()
      if (lower.includes('mp4')) state.compressMode = 'mp4'
      else if (lower.includes('mp3')) state.compressMode = 'mp3'
      else if (lower.includes('image')) state.compressMode = 'image'
    }
    updateCompressLabels()
    savePathEl.textContent = state.outputDir ? `${ui.saveToPrefix}: ${state.outputDir}` : ui.saveToNotSelected
    if (state.inputPaths.length > 0) {
      infoTextEl.textContent = ui.convertInfoReady(state.inputPaths.length)
    }
    updateRunAvailability()
  } else if (category === 'compress') {
    if (subLabel) {
      const lower = subLabel.toLowerCase()
      if (lower.includes('image')) state.compressionType = 'image'
      else if (lower.includes('pdf')) state.compressionType = 'pdf'
      else if (lower.includes('video')) state.compressionType = 'video'
      else state.compressionType = 'image'
    }
    updateCompressionLabels()
    savePathEl.textContent = state.outputDir ? `${ui.saveToPrefix}: ${state.outputDir}` : ui.saveToNotSelected
    if (state.inputPaths.length > 0) {
      infoTextEl.textContent = ui.compressInfoReady(state.inputPaths.length, getCompressionTypeLabel().toLowerCase())
    }
    updateRunAvailability()
  } else if (category === 'cleaner') {
    if (isCleanPc) {
      const copy = getCleanPcCopy()
      featureTitle.textContent = copy.title
      featureHint.textContent = currentLang === 'fr'
        ? '// analyser les cibles systeme > fermer les apps > nettoyer'
        : '// scan system cleanup targets > close apps > clean safely'
      infoTextEl.textContent = currentLang === 'fr'
        ? 'Clean PC fonctionne sur des cibles systeme et n utilise pas le panneau des fichiers.'
        : 'Clean PC works on system targets and does not use the File Panel.'
      applyCleanPcTranslations()
      updateRunAvailability()
    } else if (isCheckMeta) {
      featureTitle.textContent = getLangPack(currentLang).check.title
      featureHint.textContent = currentLang === 'ar' ? '// ???? ??????? > ???? ?????' : currentLang === 'fr' ? '// choisissez les fichiers > lancez le scan' : '// select files > run scan'
      savePathEl.textContent = ui.saveToNotRequired
      infoTextEl.textContent = state.inputPaths.length > 0
        ? ui.checkInfoReady(state.inputPaths.length)
        : ui.checkInfoIdle
      updateRunAvailability()
    } else {
      savePathEl.textContent = state.outputDir ? `${ui.saveToPrefix}: ${state.outputDir}` : ui.saveToNotSelected
      infoTextEl.textContent = state.inputPaths.length > 0
        ? ui.cleanInfoReady(state.inputPaths.length)
        : ui.cleanInfoIdle
      updateRunAvailability()
    }
  } else if (category === 'download') {
    const sub = state.activeSub || ''
    const platformMap = {
      'download-tiktok': 'TikTok',
      'download-instagram': 'Instagram',
      'download-facebook': 'Facebook',
      'download-youtube': 'YouTube',
      'download-pinterest': 'Pinterest'
    }
    const platform = platformMap[sub] || 'Video'
    featureTitle.textContent = `${platform} Downloader`
    featureHint.textContent = `// paste ${platform.toLowerCase()} video link > choose output > download`
    runBtn.textContent = `Run - Download ${platform}`
    optionsBtn.textContent = getCategorySettingLabel('download')
    infoTextEl.textContent = platform === 'TikTok'
      ? 'TikTok Downloader is ready. Paste a public video URL and choose quality in Download Setting.'
      : `${platform} Downloader is ready. Paste a public video URL and choose quality in Download Setting.`
    updateDownloadPlatform(platform)
    updateRunAvailability()
  } else if (category === 'resize') {
    const isVideoResize = state.activeSub === 'resize-video'
    runBtn.textContent = isVideoResize ? (meta.actionVideo || meta.action) : meta.action
    savePathEl.textContent = state.outputDir ? `${ui.saveToPrefix}: ${state.outputDir}` : ui.saveToNotSelected
    const resizeType = isVideoResize ? getLangPack(currentLang).sidebar.resizeVideo : getLangPack(currentLang).sidebar.resizeImage
    infoTextEl.textContent = state.inputPaths.length > 0
      ? ui.resizeInfoReady(state.inputPaths.length, resizeType.toLowerCase())
      : ui.resizeInfoIdle(isVideoResize ? getLangPack(currentLang).sidebar.resizeVideo.toLowerCase() : getLangPack(currentLang).sidebar.resizeImage.toLowerCase())
    syncResizeModeUi()
    updateRunAvailability()
  } else if (category === 'advance') {
    featureTitle.textContent = 'VirusScan'
    featureHint.textContent = '// advanced malware scanning is coming soon'
    breadcrumb.textContent = 'Premium AI Tools / VirusScan'
    resetCompressState()
    runBtn.disabled = true
    runBtn.setAttribute('disabled', 'true')
    runBtn.textContent = 'Coming Soon'
    infoTextEl.textContent = 'VirusScan is coming soon.'
    appendLog('VirusScan is coming soon.', 'info')
  } else {
    resetCompressState()
    runBtn.disabled = false
    runBtn.removeAttribute('disabled')
    savePathEl.textContent = state.outputDir ? `${ui.saveToPrefix}: ${state.outputDir}` : ui.saveToNotSelected
    infoTextEl.textContent = ui.defaultInfo
    updateRunAvailability()
  }

  appendLog(`Switched to ${meta.title}`)
}

function syncSubListsVisibility(activeCategory) {
  Object.values(NAV_SUBS).forEach((id) => closeSubItems(id))
  const activeId = getSubPanelIdForCategory(activeCategory)
  if (activeId) openSubItems(activeId)
}

function getSubPanelIdForCategory(category) {
  return Object.entries(NAV_SUBS).find(([, panelId]) => {
    const panel = document.getElementById(panelId)
    return panel?.dataset?.parent === category
  })?.[1] || null
}

function toggleSubListForCategory(category) {
  const panelId = getSubPanelIdForCategory(category)
  if (!panelId) return false
  const panel = document.getElementById(panelId)
  if (!panel) return false
  if (panel.classList.contains('open')) {
    closeSubItems(panelId)
    return true
  }
  Object.values(NAV_SUBS).forEach((id) => {
    if (id !== panelId) closeSubItems(id)
  })
  openSubItems(panelId)
  return true
}

function setActiveCategory(btn) {
  if (!btn) return
  saveCurrentFilePanelState()
  const category = btn.dataset.category

  categoryButtons.forEach((b) => b.classList.remove('active'))
  btn.classList.add('active')
  syncSubListsVisibility(category)

  subButtons.forEach((s) => s.classList.remove('active'))
  const firstSub = document.querySelector(`.sub-list[data-parent="${category}"] .sub-btn`)

  let subName = null
  if (firstSub) {
    firstSub.classList.add('active')
    subName = firstSub.textContent.replace('-', '').trim()
    state.activeSub = firstSub.dataset.sub || ''
  }

  updateCategoryUI(category, subName)
}

if (winMinBtn) {
  winMinBtn.addEventListener('click', () => {
    if (window.metaretry?.minimize) window.metaretry.minimize()
  })
}

if (winCloseBtn) {
  winCloseBtn.addEventListener('click', () => {
    if (window.metaretry?.navigate) {
      window.metaretry.navigate('client')
      return
    }
    if (window.metaretry?.close) window.metaretry.close()
  })
}

categoryButtons.forEach((btn) => {
  addPressFx(btn)
  btn.addEventListener('click', () => {
    if (btn.classList.contains('is-disabled')) {
      appendLog('VirusScan is coming soon.', 'info')
      return
    }
    if (btn.classList.contains('active')) {
      toggleSubListForCategory(btn.dataset.category)
      return
    }
    setActiveCategory(btn)
    triggerPageAnim()
  })
})

subButtons.forEach((btn) => {
  addPressFx(btn)
  btn.addEventListener('click', () => {
    if (btn.classList.contains('is-disabled')) {
      appendLog('This download platform is coming soon. TikTok, Instagram, and Facebook are available now.', 'info')
      return
    }
    saveCurrentFilePanelState()
    subButtons.forEach((b) => b.classList.remove('active'))
    btn.classList.add('active')
    state.activeSub = btn.dataset.sub || ''
    const activeCategory = document.querySelector('.cat-btn.active')
    if (!activeCategory) return
    if (activeCategory.dataset.category === 'convert') {
      if (btn.dataset.sub === 'convert-mp4') state.compressMode = 'mp4'
      if (btn.dataset.sub === 'convert-mp3') state.compressMode = 'mp3'
      if (btn.dataset.sub === 'convert-image') state.compressMode = 'image'
    } else if (activeCategory.dataset.category === 'compress') {
      let nextType = 'image'
      if (btn.dataset.sub === 'compress-pdf') nextType = 'pdf'
      else if (btn.dataset.sub === 'compress-video') nextType = 'video'
      state.compressionType = nextType
    } else if (activeCategory.dataset.category === 'cleaner') {
      resetCheckResults()
    }
    updateCategoryUI(activeCategory.dataset.category, btn.textContent.replace('-', '').trim())
  })
})

if (optionsBtn) {
  addPressFx(optionsBtn)
  optionsBtn.addEventListener('click', () => {
    if (state.activeCategory === 'compress') {
      openCompressSettings()
      return
    }
    if (state.activeCategory === 'convert') {
      openConvertSettings()
      return
    }
    if (state.activeCategory === 'cleaner') {
      if (state.activeSub === 'check-metadata') {
        openCheckSettings()
        return
      }
      if (state.activeSub === 'clean-pc') {
        return
      }
      openCleanSettings()
      return
    }
    if (state.activeCategory === 'download') {
      openDownloadSettings()
      return
    }
    if (state.activeCategory === 'resize') {
      if (resizeHistoryOverlay) {
        renderResizeHistory()
        resizeHistoryOverlay.classList.add('open')
      }
      return
    }
    document.getElementById('btn-open-settings')?.click()
  })
}

if (selectFileBtn) {
  addPressFx(selectFileBtn)
  selectFileBtn.addEventListener('click', () => {
    if (!['convert', 'compress', 'cleaner', 'resize'].includes(state.activeCategory)) {
      appendLog('File picker currently active for Convert, Compress, Cleaner, and Resize modes.', 'info')
      return
    }
    void pickInputForCurrentMode()
  })
}

if (saveToBtn) {
  addPressFx(saveToBtn)
  saveToBtn.addEventListener('click', () => {
    if (!['convert', 'compress', 'cleaner', 'resize'].includes(state.activeCategory)) {
      appendLog('Save path picker currently active for Convert, Compress, Cleaner, and Resize modes.', 'info')
      return
    }
    void pickOutputDir()
  })
}

if (selectFolderBtn) {
  addPressFx(selectFolderBtn)
  selectFolderBtn.addEventListener('click', () => {
    if (!['convert', 'compress', 'cleaner', 'resize'].includes(state.activeCategory)) {
      appendLog('Folder picker currently active for Convert, Compress, Cleaner, and Resize modes.', 'info')
      return
    }
    void pickOutputDir()
  })
}

if (runBtn) {
  addPressFx(runBtn)
  runBtn.addEventListener('click', () => {
    if (state.activeCategory === 'convert') {
      void runCompress()
      return
    }
    if (state.activeCategory === 'compress') {
      void runCompressionTask()
      return
    }
    if (state.activeCategory === 'resize') {
      void runResizeVideoTask()
      return
    }
    if (state.activeCategory === 'cleaner') {
      if (state.activeSub === 'check-metadata') {
        void runCheckMetadata()
        return
      }
      void runCleanTask()
      return
    }
    startProcess()
    appendLog('This feature is not wired yet in this build.', 'warn')
    errorStep(0, 'Feature is not wired yet in this build.')
    showError('Feature is not wired yet in this build.')
  })
}

if (checkDropZone) {
  addPressFx(checkDropZone)
  checkDropZone.addEventListener('click', () => {
    void pickInputForCurrentMode()
  })
}

if (cleanPcRunBtn) {
  addPressFx(cleanPcRunBtn)
  cleanPcRunBtn.addEventListener('click', () => {
    void requestPcCleanStart()
  })
}

document.querySelectorAll('.pc-target').forEach((target) => {
  addPressFx(target)
  target.addEventListener('click', () => {
    if (state.pcCleanRunning) return
    const isActive = target.classList.contains('active')
    const activeCountBefore = document.querySelectorAll('.pc-target.active').length
    if (!isActive && activeCountBefore >= CLEAN_PC_MAX_TARGETS) {
      addPcLog(`Maximum ${CLEAN_PC_MAX_TARGETS} cleanup targets per run.`, 'warn')
      appendLog(`Clean PC: maximum ${CLEAN_PC_MAX_TARGETS} cleanup targets per run.`, 'warn')
      return
    }
    target.classList.toggle('active')
    const activeCount = document.querySelectorAll('.pc-target.active').length
    updatePcTargetCount()
    if (!activeCount) addPcLog('No cleanup target selected.', 'warn')
  })
})

updatePcTargetCount()
refreshPcCooldown()

if (pcPreflightClose) {
  addPressFx(pcPreflightClose)
  pcPreflightClose.addEventListener('click', () => {
    setPcPreflightOpen(false)
  })
}

if (pcPreflightCloseApps) {
  addPressFx(pcPreflightCloseApps)
  pcPreflightCloseApps.addEventListener('click', async () => {
    pcPreflightCloseApps.disabled = true
    if (pcPreflightApps) pcPreflightApps.textContent = 'Closing interrupting apps...'
    const closed = await window.metaretry?.closeCleanPcBusyApps?.()
    const busy = await window.metaretry?.getCleanPcBusyApps?.()
    const stillOpen = busy?.apps || []
    if (stillOpen.length) {
      renderPcBusyApps(stillOpen)
      addPcLog('Some apps are still open. Close them before cleaning.', 'warn')
      pcPreflightCloseApps.disabled = false
      return
    }
    if (closed?.failed?.length) {
      addPcLog(`${closed.failed.length} app(s) could not be closed, but no blockers remain.`, 'warn')
    }
    setPcPreflightOpen(false)
    pcPreflightCloseApps.disabled = false
    void runPcCleanerPreview()
  })
}

function loadCheckSettings() {
  try {
    return { ...DEFAULT_CHECK_SETTINGS, ...JSON.parse(localStorage.getItem(CHECK_SETTINGS_KEY) || '{}') }
  } catch {
    return { ...DEFAULT_CHECK_SETTINGS }
  }
}

function saveCheckSettings() {
  localStorage.setItem(CHECK_SETTINGS_KEY, JSON.stringify(state.checkSettings))
}

function syncCheckSettingsUi() {
  const s = state.checkSettings || DEFAULT_CHECK_SETTINGS
  if (checkScanDepth) checkScanDepth.value = s.scanDepth || 'deep'
  if (checkRiskSensitivity) checkRiskSensitivity.value = s.riskSensitivity || 'balanced'
  if (checkIgnoreTechnical) checkIgnoreTechnical.checked = Boolean(s.ignoreTechnical)
  if (checkShowSafeFiles) checkShowSafeFiles.checked = Boolean(s.showSafeFiles)
  if (checkVerboseConsole) checkVerboseConsole.checked = Boolean(s.verboseConsole)
}

function readCheckSettingsUi() {
  return {
    scanDepth: checkScanDepth?.value || 'deep',
    riskSensitivity: checkRiskSensitivity?.value || 'balanced',
    ignoreTechnical: Boolean(checkIgnoreTechnical?.checked),
    showSafeFiles: Boolean(checkShowSafeFiles?.checked),
    verboseConsole: Boolean(checkVerboseConsole?.checked)
  }
}

function openCheckSettings() {
  if (!checkSettingsOverlay) return
  syncCheckSettingsUi()
  checkSettingsOverlay.classList.add('open')
}

function closeCheckSettings() {
  if (!checkSettingsOverlay) return
  checkSettingsOverlay.classList.remove('open')
}

function applyCheckSettingsFromUi() {
  state.checkSettings = readCheckSettingsUi()
  saveCheckSettings()
  appendLog(`Check Metadata settings updated. Depth: ${state.checkSettings.scanDepth.toUpperCase()} | Sensitivity: ${state.checkSettings.riskSensitivity.toUpperCase()}`, 'success')
  closeCheckSettings()
}

function loadDownloadSettings() {
  try {
    return normalizeDownloadSettingsForAudio({
      ...DEFAULT_DOWNLOAD_SETTINGS,
      ...JSON.parse(localStorage.getItem(DOWNLOAD_SETTINGS_KEY) || '{}')
    })
  } catch {
    return normalizeDownloadSettingsForAudio({ ...DEFAULT_DOWNLOAD_SETTINGS })
  }
}

function saveDownloadSettings() {
  localStorage.setItem(DOWNLOAD_SETTINGS_KEY, JSON.stringify(state.downloadSettings))
}

function normalizeDownloadSettingsForAudio(source = {}) {
  const next = { ...DEFAULT_DOWNLOAD_SETTINGS, ...(source || {}) }
  const quality = String(next.quality || 'best').toLowerCase()
  const format = String(next.format || 'mp4').toLowerCase()
  const forceAudioProfile = quality === 'audio' || format === DOWNLOAD_AUDIO_ONLY_FORMAT
  if (forceAudioProfile) {
    next.quality = 'audio'
    next.format = DOWNLOAD_AUDIO_ONLY_FORMAT
    next.videoCodec = 'auto'
  }
  return next
}

function syncDownloadSettingsUi() {
  state.downloadSettings = normalizeDownloadSettingsForAudio(state.downloadSettings || DEFAULT_DOWNLOAD_SETTINGS)
  const s = state.downloadSettings
  if (downloadFormat) downloadFormat.value = s.format || 'mp4'
  if (downloadVideoCodec) downloadVideoCodec.value = s.videoCodec || 'auto'
  if (downloadFilename) downloadFilename.value = s.filename || 'title'
  if (downloadMetadata) downloadMetadata.checked = Boolean(s.saveMetadata)
  if (downloadBatchUrls) downloadBatchUrls.checked = Boolean(s.batchUrls)
  if (downloadFbContentType) downloadFbContentType.value = s.fbContentType || 'auto'
  if (downloadFbPostMedia) downloadFbPostMedia.value = s.fbPostMedia || 'first'
  if (downloadFbCookiesBrowser) downloadFbCookiesBrowser.value = s.fbCookiesBrowser || 'none'
  if (downloadFbWriteThumbnail) downloadFbWriteThumbnail.checked = Boolean(s.fbWriteThumbnail)
  if (downloadFbWriteDescription) downloadFbWriteDescription.checked = Boolean(s.fbWriteDescription)
  if (downloadYtPlaylistMode) downloadYtPlaylistMode.value = s.ytPlaylistMode || 'single'
  if (downloadYtPlaylistLimit) downloadYtPlaylistLimit.value = String(Number(s.ytPlaylistLimit || 0))
  syncDownloadQualityOptions(getActiveDownloadPlatform())
  updateDownloadSavePathUi()
  renderCustomSelect(downloadFormat)
  renderCustomSelect(downloadVideoCodec)
  renderCustomSelect(downloadFilename)
  renderCustomSelect(downloadFbContentType)
  renderCustomSelect(downloadFbPostMedia)
  renderCustomSelect(downloadFbCookiesBrowser)
  renderCustomSelect(downloadYtPlaylistMode)
  syncDownloadAudioFocusUi()
  syncFacebookContentTypeUi()
}

function readDownloadSettingsUi() {
  const rawPlaylistLimit = Number.parseInt(String(downloadYtPlaylistLimit?.value || '0'), 10)
  const safePlaylistLimit = Number.isFinite(rawPlaylistLimit) ? Math.max(0, Math.min(999, rawPlaylistLimit)) : 0
  if (downloadYtPlaylistLimit) downloadYtPlaylistLimit.value = String(safePlaylistLimit)
  return normalizeDownloadSettingsForAudio({
    quality: downloadQuality?.value || 'best',
    format: downloadFormat?.value || 'mp4',
    videoCodec: downloadVideoCodec?.value || 'auto',
    filename: downloadFilename?.value || 'title',
    saveMetadata: Boolean(downloadMetadata?.checked),
    batchUrls: Boolean(downloadBatchUrls?.checked),
    fbContentType: downloadFbContentType?.value || 'auto',
    fbPostMedia: downloadFbPostMedia?.value || 'first',
    fbCookiesBrowser: downloadFbCookiesBrowser?.value || 'none',
    fbWriteThumbnail: Boolean(downloadFbWriteThumbnail?.checked),
    fbWriteDescription: Boolean(downloadFbWriteDescription?.checked),
    ytPlaylistMode: downloadYtPlaylistMode?.value || 'single',
    ytPlaylistLimit: safePlaylistLimit
  })
}

function syncDownloadAudioFocusUi() {
  const quality = String(downloadQuality?.value || state.downloadSettings?.quality || 'best').toLowerCase()
  const format = String(downloadFormat?.value || state.downloadSettings?.format || 'mp4').toLowerCase()
  const audioFocused = quality === 'audio' || format === DOWNLOAD_AUDIO_ONLY_FORMAT
  if (!downloadVideoCodec) return
  downloadVideoCodec.disabled = audioFocused
  const codecField = downloadVideoCodec.closest('.tool-field')
  if (codecField) {
    codecField.style.opacity = audioFocused ? '0.55' : ''
    codecField.style.pointerEvents = audioFocused ? 'none' : ''
  }
  const ui = customSelectMap.get(downloadVideoCodec)
  const trigger = ui?.root?.querySelector('.custom-select-trigger')
  if (trigger) trigger.disabled = audioFocused
}

function syncFacebookContentTypeUi() {
  const isFacebook = getActiveDownloadPlatform() === 'facebook'
  const contentType = String(downloadFbContentType?.value || state.downloadSettings?.fbContentType || 'auto').toLowerCase()
  const imageMode = isFacebook && contentType === 'images'
  const reelsMode = isFacebook && contentType === 'reels'
  const videosMode = isFacebook && contentType === 'videos'
  const postsMode = isFacebook && contentType === 'posts'
  const autoMode = isFacebook && contentType === 'auto'
  const postScopeNeeded = isFacebook && (autoMode || postsMode || imageMode)
  const videoControlsNeeded = isFacebook && !imageMode
  const metadataSwitchesNeeded = isFacebook && !imageMode

  if (downloadQualityField) downloadQualityField.hidden = !videoControlsNeeded
  if (downloadFormatField) downloadFormatField.hidden = !videoControlsNeeded
  if (downloadVideoCodecField) downloadVideoCodecField.hidden = !videoControlsNeeded

  if (downloadFbPostMediaField) downloadFbPostMediaField.hidden = !postScopeNeeded
  if (downloadFbWriteThumbnailField) downloadFbWriteThumbnailField.hidden = !metadataSwitchesNeeded
  if (downloadFbWriteDescriptionField) downloadFbWriteDescriptionField.hidden = !metadataSwitchesNeeded

  if (downloadFbPostMediaLabel) {
    downloadFbPostMediaLabel.textContent = imageMode
      ? 'Image Scope'
      : (postsMode ? 'Post Media Scope' : 'Post Media Scope (posts)')
  }
  if (downloadFbContentTypeLabel) {
    downloadFbContentTypeLabel.textContent = 'Content Type'
  }

  if (downloadFacebookModeHint) {
    if (!isFacebook) {
      downloadFacebookModeHint.textContent = 'Auto mode keeps all Facebook content options available.'
    } else if (imageMode) {
      downloadFacebookModeHint.textContent = 'Images mode hides video-only controls (Quality, Format, Codec) and keeps image-focused post scope.'
    } else if (reelsMode) {
      downloadFacebookModeHint.textContent = 'Reels mode uses video controls only. Post media scope is hidden because reels are single media items.'
    } else if (videosMode) {
      downloadFacebookModeHint.textContent = 'Videos mode uses video controls only. Post media scope is hidden for direct video links.'
    } else if (postsMode) {
      downloadFacebookModeHint.textContent = 'Posts mode keeps post media scope enabled so you can choose first media or all media in post.'
    } else {
      downloadFacebookModeHint.textContent = 'Auto mode keeps all Facebook content options available.'
    }
  }

  if (imageMode) {
    if (downloadQuality) downloadQuality.value = 'best'
    if (downloadFormat) downloadFormat.value = 'mp4'
    if (downloadVideoCodec) downloadVideoCodec.value = 'auto'
    renderCustomSelect(downloadQuality)
    renderCustomSelect(downloadFormat)
    renderCustomSelect(downloadVideoCodec)
  }
}

function openDownloadSettings() {
  if (!downloadSettingsOverlay) return
  syncDownloadSettingsUi()
  downloadSettingsOverlay.classList.add('open')
}

function closeDownloadSettings() {
  if (!downloadSettingsOverlay) return
  downloadSettingsOverlay.classList.remove('open')
}

function applyDownloadSettingsFromUi() {
  state.downloadSettings = normalizeDownloadSettingsForAudio(readDownloadSettingsUi())
  saveDownloadSettings()
  syncDownloadSettingsUi()
  const q = String(state.downloadSettings.quality || 'best')
  const qLabel = /^h\d{3,4}$/i.test(q) ? `${q.replace(/^h/i, '')}p (exact)` : q.toUpperCase()
  const codecLabel = String(state.downloadSettings.videoCodec || 'auto').toUpperCase()
  const ytPart = state.downloadSettings.ytPlaylistMode === 'playlist'
    ? ` | Playlist: ON (${Number(state.downloadSettings.ytPlaylistLimit || 0) || 'ALL'})`
    : ''
  appendLog(`Download settings updated. Quality: ${qLabel} | Format: ${state.downloadSettings.format.toUpperCase()} | Codec: ${codecLabel}${ytPart}`, 'success')
  updateDownloadPlatform(downloadTitle?.textContent || 'TikTok')
  closeDownloadSettings()
}

function getActiveDownloadPlatform() {
  if (state.activeSub === 'download-pinterest') return 'pinterest'
  if (state.activeSub === 'download-youtube') return 'youtube'
  if (state.activeSub === 'download-instagram') return 'instagram'
  if (state.activeSub === 'download-facebook') return 'facebook'
  return 'tiktok'
}

function getDownloadPlatformMeta(platform = getActiveDownloadPlatform()) {
  if (platform === 'youtube') {
    return {
      key: 'youtube',
      label: 'YouTube',
      hostText: 'YouTube URLs',
      urlPattern: /(?:youtube\.com|youtu\.be)/i
    }
  }
  if (platform === 'facebook') {
    return {
      key: 'facebook',
      label: 'Facebook',
      hostText: 'Facebook URLs',
      urlPattern: /(?:facebook\.com|fb\.watch)/i
    }
  }
  if (platform === 'instagram') {
    return {
      key: 'instagram',
      label: 'Instagram',
      hostText: 'Instagram URLs',
      urlPattern: /(?:instagram\.com|instagr\.am)/i
    }
  }
  if (platform === 'pinterest') {
    return {
      key: 'pinterest',
      label: 'Pinterest',
      hostText: 'Pinterest URLs',
      urlPattern: /(?:pinterest\.com|pin\.it)/i
    }
  }
  return {
    key: 'tiktok',
    label: 'TikTok',
    hostText: 'TikTok URLs',
    urlPattern: /tiktok\.com/i
  }
}

function isValidDownloadUrlForPlatform(url, platform = getActiveDownloadPlatform()) {
  const value = String(url || '').trim()
  if (!value) return false
  if (platform === 'youtube') {
    return /^https?:\/\/(?:www\.)?(?:youtube\.com\/watch\?v=|youtube\.com\/shorts\/|youtu\.be\/)/i.test(value)
  }
  if (platform === 'facebook') {
    return /^https?:\/\/(?:www\.)?facebook\.com\/(?:reel|watch|share\/r|[^/]+\/videos|[^/]+\/posts|photo\/|story\.php|permalink\.php)/i.test(value)
      || /^https?:\/\/(?:www\.)?fb\.watch\//i.test(value)
  }
  if (platform === 'instagram') {
    return /^https?:\/\/(?:www\.)?instagram\.com\/(?:reel|reels|p|tv|stories)\//i.test(value)
      || /^https?:\/\/(?:www\.)?instagr\.am\//i.test(value)
  }
  if (platform === 'pinterest') {
    return /^https?:\/\/(?:www\.)?pinterest\.[a-z.]+\/pin\/\d+/i.test(value)
      || /^https?:\/\/pin\.it\//i.test(value)
      || /^https?:\/\/(?:www\.)?pinterest\.[a-z.]+\/.+\/.+/i.test(value)
  }
  return /^https?:\/\/(?:www\.|vm\.|vt\.)?tiktok\.com\//i.test(value)
}

function getDefaultDownloadQualityOptions(platform = getActiveDownloadPlatform()) {
  const key = ['tiktok', 'instagram', 'facebook', 'youtube', 'pinterest'].includes(platform) ? platform : 'tiktok'
  return (DEFAULT_DOWNLOAD_QUALITY_OPTIONS[key] || DEFAULT_DOWNLOAD_QUALITY_OPTIONS.tiktok).map((item) => ({ ...item }))
}

function applyDownloadQualityOptions(options = [], preferredValue = '') {
  if (!downloadQuality) return
  const safeOptions = (Array.isArray(options) && options.length ? options : getDefaultDownloadQualityOptions()).map((item) => ({ ...item }))
  if (!safeOptions.some((item) => String(item.value || '').toLowerCase() === 'audio')) {
    safeOptions.push({ value: 'audio', label: 'Audio only' })
  }
  const current = String(downloadQuality.value || '')
  const target = String(preferredValue || current || state.downloadSettings?.quality || 'best')
  downloadQuality.innerHTML = ''
  safeOptions.forEach((item) => {
    const option = document.createElement('option')
    option.value = String(item.value || 'best')
    option.textContent = String(item.label || item.value || 'Best available')
    downloadQuality.appendChild(option)
  })
  const valueExists = safeOptions.some((item) => String(item.value) === target)
  downloadQuality.value = valueExists ? target : (safeOptions[0]?.value || 'best')
  renderCustomSelect(downloadQuality)
}

function syncDownloadQualityOptions(platform = getActiveDownloadPlatform()) {
  const normalized = ['tiktok', 'instagram', 'facebook', 'youtube', 'pinterest'].includes(platform) ? platform : 'tiktok'
  const catalog = state.downloadQualityCatalog?.[normalized]
  const options = catalog?.options?.length ? catalog.options : getDefaultDownloadQualityOptions(normalized)
  applyDownloadQualityOptions(options, state.downloadSettings?.quality || 'best')
  if (downloadQualityProbeInfo) {
    if (catalog?.sourceUrl) {
      const maxPart = catalog.maxHeight ? `max ${catalog.maxHeight}p` : 'unknown max'
      const titlePart = catalog.title ? ` | ${catalog.title}` : ''
      downloadQualityProbeInfo.textContent = `URL scanned: ${maxPart}${titlePart}`
    } else {
      downloadQualityProbeInfo.textContent = 'Paste URL then press "Read qualities from URL" to get exact resolutions.'
    }
  }
}

function updateDownloadPlatform(platform = 'TikTok') {
  const batchEnabled = Boolean(state.downloadSettings?.batchUrls)
  const lower = String(platform || '').toLowerCase()
  const normalized = lower.includes('youtube')
    ? 'youtube'
    : (lower.includes('pinterest')
      ? 'pinterest'
      : (lower.includes('instagram') ? 'instagram' : (lower.includes('facebook') ? 'facebook' : 'tiktok')))
  state.downloadPlatform = normalized
  state.downloadPlatformLabel = normalized === 'youtube'
    ? 'YouTube'
    : (normalized === 'instagram' ? 'Instagram' : (normalized === 'facebook' ? 'Facebook' : (normalized === 'pinterest' ? 'Pinterest' : 'TikTok')))
  const activeLabel = state.downloadPlatformLabel
  if (downloadTitle) downloadTitle.textContent = platform
  if (downloadPlatformBadge) downloadPlatformBadge.textContent = activeLabel
  if (downloadSubtitle) downloadSubtitle.textContent = `Paste a ${activeLabel} video URL, choose quality, then download.`
  if (downloadUrlCardSub) {
    downloadUrlCardSub.textContent = normalized === 'youtube'
      ? 'Supports public YouTube video and Shorts links.'
      : (normalized === 'instagram'
      ? 'Supports public Instagram reel/post/story links.'
      : (normalized === 'facebook'
        ? 'Supports public Facebook reel/video/post links.'
        : (normalized === 'pinterest'
          ? 'Supports public Pinterest pin links (video and image pins).'
          : 'Supports public TikTok video links.')))
  }
  if (downloadPreviewTitle) downloadPreviewTitle.textContent = `Waiting for ${activeLabel} URL`
  if (downloadSettingsTitle) downloadSettingsTitle.textContent = `${activeLabel} Download Setting`
  if (downloadSettingsNote) {
    downloadSettingsNote.textContent = normalized === 'youtube'
      ? 'YouTube downloads use yt-dlp. Enable Playlist Mode to download full playlists. Codec preference is best-effort and depends on source availability.'
      : (normalized === 'instagram'
      ? 'Instagram downloads use yt-dlp. Some private, age-restricted, or login-protected reels/posts may be blocked.'
      : (normalized === 'facebook'
        ? 'Facebook downloads use yt-dlp. For protected/private content, enable Browser Cookies in Facebook Advanced.'
        : (normalized === 'pinterest'
          ? 'Pinterest downloads use yt-dlp. Some pins may be image-only or blocked by region/account privacy.'
          : 'TikTok downloads use yt-dlp. Internet is required, and private/deleted/restricted videos may still be blocked by the platform.')))
  }
  if (downloadHint) downloadHint.textContent = `Tip: use Setting to choose quality, format, and filename behavior for ${activeLabel}.`
  if (downloadEmpty?.querySelector('span')) downloadEmpty.querySelector('span').textContent = `No ${activeLabel} downloads yet`
  if (downloadFacebookGroup) downloadFacebookGroup.hidden = normalized !== 'facebook'
  if (downloadYoutubeGroup) downloadYoutubeGroup.hidden = normalized !== 'youtube'
  syncDownloadQualityOptions(normalized)
  syncDownloadAudioFocusUi()
  syncFacebookContentTypeUi()
  if (downloadUrlInput) {
    downloadUrlInput.placeholder = normalized === 'tiktok'
      ? (batchEnabled ? 'Paste up to 10 TikTok URLs, one per line...' : 'https://www.tiktok.com/@user/video/...')
      : (normalized === 'instagram'
        ? (batchEnabled ? 'Paste up to 10 Instagram URLs, one per line...' : 'https://www.instagram.com/reel/...')
        : (normalized === 'facebook'
          ? (batchEnabled ? 'Paste up to 10 Facebook URLs, one per line...' : 'https://www.facebook.com/reel/...')
          : (normalized === 'pinterest'
            ? (batchEnabled ? 'Paste up to 10 Pinterest URLs, one per line...' : 'https://www.pinterest.com/pin/...')
            : (batchEnabled ? 'Paste up to 10 YouTube URLs, one per line...' : 'https://www.youtube.com/watch?v=...'))))
    downloadUrlInput.rows = batchEnabled ? 5 : 1
    downloadUrlInput.classList.toggle('batch-mode', batchEnabled)
  }
}

function updateDownloadSavePathUi() {
  if (!downloadSavePath) return
  downloadSavePath.textContent = state.outputDir || 'Default: Windows Downloads\\Metaretry'
  downloadSavePath.title = state.outputDir || 'If no folder is selected, files are saved to Windows Downloads\\Metaretry.'
}

async function pickDownloadOutputDir() {
  await pickOutputDir()
  updateDownloadSavePathUi()
  appendLog('Download save location updated.', 'success')
}

function toLocalFileUrl(filePath) {
  const normalized = String(filePath || '').replace(/\\/g, '/')
  if (!normalized) return ''
  const parts = normalized.split('/').map((part, index) => {
    if (index === 0 && /^[A-Za-z]:$/.test(part)) return part
    return encodeURIComponent(part)
  })
  return `file:///${parts.join('/')}`
}

function clearDownloadPreviewMedia() {
  if (!downloadPreviewVideo) return
  downloadPreviewVideo.pause()
  downloadPreviewVideo.removeAttribute('src')
  downloadPreviewVideo.load()
  downloadPreviewVideo.hidden = true
  document.querySelector('.dl-play-core')?.removeAttribute('hidden')
  document.querySelector('.dl-scan-lines')?.removeAttribute('hidden')
}

function setDownloadConsoleStatus(status = 'ready') {
  if (!downloadConsoleStatus) return
  downloadConsoleStatus.textContent = status
  downloadConsoleStatus.classList.remove('warn', 'error', 'busy', 'success')
  if (['warn', 'error', 'busy', 'success'].includes(status)) downloadConsoleStatus.classList.add(status)
}

function addDownloadLog(message, type = 'info') {
  if (!downloadConsoleBody) return
  const line = document.createElement('div')
  line.className = `dl-console-line ${type}`
  const time = new Date().toTimeString().slice(0, 8)
  line.innerHTML = `<span>${time}</span><b>${message}</b>`
  downloadConsoleBody.appendChild(line)
  downloadConsoleBody.scrollTo({ top: downloadConsoleBody.scrollHeight, behavior: 'smooth' })
  const lines = downloadConsoleBody.querySelectorAll('.dl-console-line')
  if (lines.length > 160) lines[0].remove()
}

function loadDownloadHistory() {
  try {
    const parsed = JSON.parse(localStorage.getItem(DOWNLOAD_HISTORY_KEY) || '[]')
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveDownloadHistory() {
  try {
    localStorage.setItem(DOWNLOAD_HISTORY_KEY, JSON.stringify(state.downloadHistory.slice(0, 300)))
  } catch { }
}

function compactDownloadItem(item) {
  const qualityValue = String(item.quality || state.downloadSettings?.quality || 'best')
  const qualityLabel = /^h\d{3,4}$/i.test(qualityValue)
    ? `${qualityValue.replace(/^h/i, '')}p`
    : qualityValue
  return {
    id: item.id || `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    platform: item.platform || 'TikTok',
    title: item.title || 'Video',
    url: item.url || '',
    quality: qualityLabel,
    format: item.format || state.downloadSettings?.format || 'mp4',
    filePath: item.filePath || '',
    storePath: item.storePath || '',
    size: Number(item.size || 0),
    savedAt: item.savedAt || new Date().toISOString()
  }
}

function addDownloadHistoryItems(items = []) {
  const existing = new Set(state.downloadHistory.map((item) => item.url || item.filePath || item.id))
  const incoming = items
    .map(compactDownloadItem)
    .filter((item) => {
      const key = item.url || item.filePath || item.id
      if (!key || existing.has(key)) return false
      existing.add(key)
      return true
    })
  if (!incoming.length) return
  state.downloadHistory.unshift(...incoming)
  state.downloadHistory = state.downloadHistory.slice(0, 300)
  saveDownloadHistory()
  renderDownloadHistory()
}

function previewDownloadItem(item) {
  if (!item) return
  if (downloadPreviewTitle) downloadPreviewTitle.textContent = item.title
  if (downloadPreviewMeta) {
    downloadPreviewMeta.textContent = item.filePath
      ? `${item.format.toUpperCase()} - ${item.quality} - ${item.filePath}`
      : `${item.platform} - ${item.format.toUpperCase()} - ${item.quality} - ready to watch`
  }
  if (!downloadPreviewVideo || !item.filePath) {
    clearDownloadPreviewMedia()
    return
  }
  downloadPreviewVideo.src = toLocalFileUrl(item.filePath)
  downloadPreviewVideo.hidden = false
  document.querySelector('.dl-play-core')?.setAttribute('hidden', 'hidden')
  document.querySelector('.dl-scan-lines')?.setAttribute('hidden', 'hidden')
  downloadPreviewVideo.load()
}

function openStoredDownloadPreview(item) {
  if (!item) return
  const mediaPath = item.storePath || item.filePath
  if (!mediaPath || !downloadPreviewOverlay || !downloadPreviewPlayer) {
    addDownloadLog('Preview is unavailable because the internal stored copy is missing.', 'warn')
    return
  }
  if (downloadPreviewModalTitle) downloadPreviewModalTitle.textContent = item.title || 'Preview'
  if (downloadPreviewModalSub) downloadPreviewModalSub.textContent = item.storePath
    ? 'Playing from Metaretry internal storage.'
    : 'Playing from the exported file path.'
  downloadPreviewPlayer.src = toLocalFileUrl(mediaPath)
  downloadPreviewPlayer.load()
  downloadPreviewOverlay.classList.add('open')
}

function closeStoredDownloadPreview() {
  if (downloadPreviewPlayer) {
    downloadPreviewPlayer.pause()
    downloadPreviewPlayer.removeAttribute('src')
    downloadPreviewPlayer.load()
  }
  if (downloadPreviewOverlay) downloadPreviewOverlay.classList.remove('open')
}

function renderDownloadList() {
  if (!downloadList || !downloadEmpty || !downloadListCount) return
  downloadList.innerHTML = ''
  downloadEmpty.hidden = state.downloadItems.length > 0
  downloadListCount.textContent = `${state.downloadSelectedIds.size} item${state.downloadSelectedIds.size === 1 ? '' : 's'} selected`
  state.downloadItems.forEach((item) => {
    const row = document.createElement('div')
    row.className = `dl-item ${state.downloadSelectedIds.has(item.id) ? 'selected' : ''}`
    row.innerHTML = `
      <button class="dl-item-check" data-dl-select="${item.id}" type="button"></button>
      <div class="dl-item-thumb"><svg viewBox="0 0 24 24"><path d="M9 7l8 5-8 5z" fill="currentColor"/></svg></div>
      <div class="dl-item-main">
        <b>${item.title}</b>
      </div>
      <button class="dl-row-btn" data-dl-open="${item.id}" type="button">View</button>
      <button class="dl-row-btn" data-dl-download="${item.id}" type="button">Download</button>
      <button class="dl-row-btn danger" data-dl-delete="${item.id}" type="button">Delete</button>
    `
    downloadList.appendChild(row)
  })
}

function renderDownloadHistory() {
  if (!downloadHistoryList || !downloadHistoryEmpty) return
  downloadHistoryList.innerHTML = ''
  downloadHistoryEmpty.hidden = state.downloadHistory.length > 0
  state.downloadHistory.forEach((item) => {
    const row = document.createElement('div')
    row.className = `dl-item history ${state.downloadHistorySelectedIds.has(item.id) ? 'selected' : ''}`
    row.innerHTML = `
      <button class="dl-item-check" data-hist-select="${item.id}" type="button"></button>
      <div class="dl-item-thumb"><svg viewBox="0 0 24 24"><path d="M9 7l8 5-8 5z" fill="currentColor"/></svg></div>
      <div class="dl-item-main"><b>${item.title}</b></div>
      <button class="dl-row-btn" data-hist-open="${item.id}" type="button">View</button>
      <button class="dl-row-btn" data-hist-download="${item.id}" type="button">Download</button>
    `
    downloadHistoryList.appendChild(row)
  })
}

function selectDownloadItem(id) {
  if (!id) return
  if (state.downloadSelectedIds.has(id)) state.downloadSelectedIds.delete(id)
  else state.downloadSelectedIds.add(id)
  renderDownloadList()
}

function selectAllDownloadItems() {
  if (!state.downloadItems.length) {
    addDownloadLog('No downloaded files available to select.', 'warn')
    return
  }
  const allSelected = state.downloadItems.every((item) => state.downloadSelectedIds.has(item.id))
  if (allSelected) state.downloadSelectedIds.clear()
  else state.downloadItems.forEach((item) => state.downloadSelectedIds.add(item.id))
  renderDownloadList()
  addDownloadLog(allSelected ? 'Selection cleared.' : `Selected ${state.downloadSelectedIds.size} file(s).`, 'info')
}

function selectDownloadHistoryItem(id) {
  if (!id) return
  if (state.downloadHistorySelectedIds.has(id)) state.downloadHistorySelectedIds.delete(id)
  else state.downloadHistorySelectedIds.add(id)
  renderDownloadHistory()
}

function selectAllDownloadHistoryItems() {
  if (!state.downloadHistory.length) return
  const allSelected = state.downloadHistory.every((item) => state.downloadHistorySelectedIds.has(item.id))
  if (allSelected) state.downloadHistorySelectedIds.clear()
  else state.downloadHistory.forEach((item) => state.downloadHistorySelectedIds.add(item.id))
  renderDownloadHistory()
}

function getDownloadItemById(id, list = state.downloadItems) {
  return list.find((entry) => entry.id === id)
}

function showDownloadItem(id) {
  const item = getDownloadItemById(id) || getDownloadItemById(id, state.downloadHistory)
  if (!item) return
  appendLog(`Previewing stored video: ${item.title}`, 'info')
  addDownloadLog(`Previewing from internal storage: ${item.title}`, 'info')
  openStoredDownloadPreview(item)
}

async function redownloadDownloadItem(id, source = state.downloadItems) {
  const item = getDownloadItemById(id, source)
  if (!item) return
  if (item.storePath && window.metaretry?.restoreDownload) {
    addDownloadLog(`Restoring from internal storage: ${item.title}`, 'info')
    const res = await window.metaretry.restoreDownload({
      storePath: item.storePath,
      fileName: item.title,
      outputDir: state.outputDir
    })
    if (!res?.ok) {
      addDownloadLog(res?.error || 'Could not restore the stored file.', 'error')
      return
    }
    const restored = {
      ...item,
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      filePath: res.path,
      savedAt: new Date().toISOString()
    }
    state.downloadItems.unshift(restored)
    renderDownloadList()
    addDownloadLog(`Restored to device: ${res.path}`, 'success')
    appendLog(`Download restored from internal storage: ${restored.title}`, 'success')
    return
  }
  if (!item.url) {
    addDownloadLog('This item does not have a source URL, so it cannot be downloaded again.', 'warn')
    return
  }
  const itemPlatform = String(item.platform || '')
  const platform = /facebook/i.test(itemPlatform)
    ? 'facebook'
    : (/instagram/i.test(itemPlatform) ? 'instagram' : (/youtube/i.test(itemPlatform) ? 'youtube' : 'tiktok'))
  const platformLabel = platform === 'instagram' ? 'Instagram' : (platform === 'facebook' ? 'Facebook' : 'TikTok')
  addDownloadLog(`No internal copy found. Re-downloading from ${platformLabel}: ${item.title}`, 'warn')
  void startTikTokDownloadQueue([item.url], 'history', platform)
}

async function deleteDownloadItems(ids) {
  const selectedIds = new Set(ids.filter(Boolean))
  if (!selectedIds.size) {
    appendLog('Select a downloaded item before deleting.', 'warn')
    return
  }
  const before = state.downloadItems.length
  const removedItems = state.downloadItems.filter((item) => selectedIds.has(item.id))
  addDownloadHistoryItems(removedItems)
  state.downloadItems = state.downloadItems.filter((item) => !selectedIds.has(item.id))
  selectedIds.forEach((id) => state.downloadSelectedIds.delete(id))
  renderDownloadList()
  const removed = before - state.downloadItems.length
  appendLog(`Removed ${removed} downloaded item${removed === 1 ? '' : 's'} from the app list. Files were not deleted from your device.`, removed > 0 ? 'warn' : 'info')
  addDownloadLog(`Removed ${removed} item${removed === 1 ? '' : 's'} from Downloaded files and moved them to History.`, removed > 0 ? 'warn' : 'info')
  if (!state.downloadItems.length && downloadPreviewTitle && downloadPreviewMeta) {
    downloadPreviewTitle.textContent = `Waiting for ${downloadTitle?.textContent || 'video'} URL`
    downloadPreviewMeta.textContent = 'No file downloaded yet.'
    clearDownloadPreviewMedia()
  }
}

function removeDownloadHistoryItems() {
  if (!state.downloadHistorySelectedIds.size) return
  const count = state.downloadHistorySelectedIds.size
  const ok = window.confirm(`Remove ${count} history item${count === 1 ? '' : 's'} permanently from Metaretry History?\n\nIf you remove them here, you cannot restore them from the app.`)
  if (!ok) return
  state.downloadHistory = state.downloadHistory.filter((item) => !state.downloadHistorySelectedIds.has(item.id))
  state.downloadHistorySelectedIds.clear()
  saveDownloadHistory()
  renderDownloadHistory()
  addDownloadLog(`Removed ${count} history item${count === 1 ? '' : 's'} permanently from app history.`, 'warn')
}

function openDownloadHistory() {
  if (!downloadHistoryOverlay) return
  renderDownloadHistory()
  downloadHistoryOverlay.classList.add('open')
}

function closeDownloadHistory() {
  if (!downloadHistoryOverlay) return
  downloadHistoryOverlay.classList.remove('open')
}

function setDownloadProgress(pct, title, sub, stateText) {
  const safePct = Math.max(0, Math.min(100, Math.round(pct)))
  if (downloadProcessFill) downloadProcessFill.style.width = `${safePct}%`
  if (downloadProcessPct) downloadProcessPct.textContent = `${safePct}%`
  if (downloadProcessTitle && title) downloadProcessTitle.textContent = title
  if (downloadProcessSub && sub) downloadProcessSub.textContent = sub
  if (downloadProcessState && stateText) downloadProcessState.textContent = stateText
}

function setDownloadButtonAvailability(status) {
  state.downloadStatus = status || state.downloadStatus
  if (!downloadStartBtn) return
  const available = Boolean(state.downloadStatus?.ok) && !state.isDownloading
  downloadStartBtn.disabled = !available
  downloadStartBtn.classList.toggle('net-disabled', !available)
  const platformLabel = state.downloadPlatformLabel || 'Video'
  downloadStartBtn.title = available
    ? `Download ${platformLabel} video`
    : (state.downloadStatus?.error || 'Internet connection is required for Download.')
}

async function refreshDownloadAvailability() {
  const platform = getActiveDownloadPlatform()
  const fallback = {
    ok: typeof navigator === 'undefined' ? false : navigator.onLine,
    online: typeof navigator === 'undefined' ? false : navigator.onLine,
    toolReady: Boolean(window.metaretry?.downloadMedia || window.metaretry?.downloadTikTok),
    error: 'Internet connection is required for Download.'
  }
  if (!window.metaretry?.getDownloadStatus) {
    setDownloadButtonAvailability(fallback)
    return fallback
  }
  try {
    const status = await window.metaretry.getDownloadStatus({ platform })
    setDownloadButtonAvailability(status)
    return status
  } catch {
    setDownloadButtonAvailability(fallback)
    return fallback
  }
}

function handleDownloadProgress(payload = {}) {
  if (!payload || !state.isDownloading) return
  const platformLabel = payload.platform === 'instagram'
    ? 'Instagram'
    : (payload.platform === 'facebook' ? 'Facebook' : (state.downloadPlatformLabel || 'TikTok'))
  const total = Number(payload.total || 1)
  const index = Number(payload.index || 0)
  const label = total > 1 ? `Downloading ${platformLabel} ${Math.min(index + 1, total)} / ${total}` : `Downloading ${platformLabel} video`
  const itemText = payload.itemPercent != null ? `item ${payload.itemPercent}%` : 'working'
  const speedText = payload.speed ? ` - ${payload.speed}` : ''
  const etaText = payload.eta ? ` - ETA ${payload.eta}` : ''
  if (payload.type === 'start') {
    setDownloadProgress(payload.percent || 0, label, '// starting yt-dlp engine...', 'starting')
    appendLog(`${platformLabel}: started item ${index + 1}/${total}.`, 'info')
    addDownloadLog(`Started item ${index + 1}/${total}. yt-dlp is checking the URL.`, 'info')
    setDownloadConsoleStatus('busy')
    return
  }
  if (payload.type === 'progress') {
    setDownloadProgress(payload.percent || 0, label, `// ${itemText}${speedText}${etaText}`, 'downloading')
    if (payload.itemPercent % 20 === 0) addDownloadLog(`Progress item ${index + 1}/${total}: ${payload.itemPercent}%${speedText}${etaText}`, 'info')
    return
  }
  if (payload.type === 'log' && payload.line) {
    setDownloadProgress(payload.percent || 0, label, `// ${payload.line.slice(0, 80)}`, 'processing')
    if (/error|failed|unable|denied/i.test(payload.line)) addDownloadLog(payload.line, 'error')
    else if (/warning|retry|fragment/i.test(payload.line)) addDownloadLog(payload.line, 'warn')
    return
  }
  if (payload.type === 'warn' && payload.line) {
    setDownloadProgress(payload.percent || 0, label, `// ${payload.line.slice(0, 80)}`, 'downloading')
    addDownloadLog(payload.line, 'warn')
    setDownloadConsoleStatus('warn')
    return
  }
  if (payload.type === 'complete') {
    setDownloadProgress(100, 'Download complete', '// all queued files are ready.', 'complete')
    setDownloadConsoleStatus('success')
    addDownloadLog('Download queue completed successfully.', 'success')
  }
}

function parseDownloadUrls(raw, batchEnabled) {
  const parts = String(raw || '')
    .split(/[\n\r\t, ]+/)
    .map((url) => url.trim())
    .filter(Boolean)
  const unique = [...new Set(parts)]
  if (!batchEnabled) return unique.slice(0, 1)
  return unique.slice(0, 10)
}

function normalizeSingleDownloadUrl(raw) {
  return String(raw || '')
    .split(/[\n\r\t, ]+/)
    .map((url) => url.trim())
    .filter(Boolean)[0] || ''
}

function getFirstDownloadUrlFromInput() {
  const batchEnabled = Boolean(state.downloadSettings?.batchUrls)
  const urls = parseDownloadUrls(downloadUrlInput?.value || '', batchEnabled)
  return urls[0] || ''
}

async function probeDownloadQualitiesFromInput(openSettingsAfter = false) {
  if (state.downloadProbeBusy) return
  const platform = getActiveDownloadPlatform()
  const platformMeta = getDownloadPlatformMeta(platform)
  const url = getFirstDownloadUrlFromInput()
  if (!url) {
    markDownloadUrlInvalid(`Paste a ${platformMeta.label} URL first, then run quality scan.`)
    addDownloadLog(`No URL to scan. Paste one ${platformMeta.label} link first.`, 'warn')
    return
  }
  if (!isValidDownloadUrlForPlatform(url, platform)) {
    markDownloadUrlInvalid(`Invalid ${platformMeta.label} URL. Quality scan works only with ${platformMeta.hostText}.`)
    addDownloadLog(`Cannot scan quality: invalid ${platformMeta.label} URL format.`, 'error')
    return
  }
  if (!window.metaretry?.probeDownload) {
    addDownloadLog('Quality scan backend is not available in preload.', 'error')
    return
  }
  state.downloadProbeBusy = true
  if (downloadProbeBtn) downloadProbeBtn.disabled = true
  if (downloadProbeInSettings) downloadProbeInSettings.disabled = true
  if (downloadQualityProbeInfo) downloadQualityProbeInfo.textContent = 'Scanning available qualities from source URL...'
  addDownloadLog(`Scanning ${platformMeta.label} qualities...`, 'info')
  try {
    const result = await window.metaretry.probeDownload({
      platform,
      url,
      settings: state.downloadSettings
    })
    if (!result?.ok) {
      if (downloadQualityProbeInfo) downloadQualityProbeInfo.textContent = result?.error || 'Quality scan failed.'
      addDownloadLog(result?.error || 'Quality scan failed.', 'error')
      return
    }
    const options = Array.isArray(result.qualityOptions) && result.qualityOptions.length
      ? result.qualityOptions
      : getDefaultDownloadQualityOptions(platform)
    if (!state.downloadQualityCatalog) {
      state.downloadQualityCatalog = { tiktok: null, instagram: null, facebook: null, youtube: null, pinterest: null }
    }
    state.downloadQualityCatalog[platform] = {
      options,
      sourceUrl: url,
      title: result.title || '',
      maxHeight: Number(result.maxHeight || 0),
      hasAudio: Boolean(result.hasAudio),
      scannedAt: Date.now()
    }
    syncDownloadQualityOptions(platform)
    if (!options.some((item) => String(item.value) === String(state.downloadSettings?.quality || ''))) {
      state.downloadSettings.quality = String(options[0]?.value || 'best')
      if (downloadQuality) downloadQuality.value = state.downloadSettings.quality
      saveDownloadSettings()
    }
    if (downloadQualityProbeInfo) {
      const maxPart = result.maxHeight ? `max ${result.maxHeight}p` : 'unknown max'
      downloadQualityProbeInfo.textContent = `Quality scan complete: ${maxPart}${result.title ? ` | ${result.title}` : ''}`
    }
    addDownloadLog(`Quality scan complete. Found ${options.length} selectable option(s).`, 'success')
    if (openSettingsAfter && downloadSettingsOverlay && !downloadSettingsOverlay.classList.contains('open')) {
      openDownloadSettings()
    }
  } catch (error) {
    if (downloadQualityProbeInfo) downloadQualityProbeInfo.textContent = 'Quality scan crashed.'
    addDownloadLog(`Quality scan crashed: ${error?.message || error}`, 'error')
  } finally {
    state.downloadProbeBusy = false
    if (downloadProbeBtn) downloadProbeBtn.disabled = false
    if (downloadProbeInSettings) downloadProbeInSettings.disabled = false
  }
}

function markDownloadUrlInvalid(message) {
  if (downloadUrlInput) {
    downloadUrlInput.classList.remove('needs-url')
    void downloadUrlInput.offsetWidth
    downloadUrlInput.classList.add('needs-url')
  }
  appendLog(message, 'warn')
}

async function stopDownloadProcess() {
  if (!state.isDownloading) return
  const platformLabel = state.downloadPlatformLabel || 'Video'
  addDownloadLog('Stop requested. Terminating active downloader process...', 'warn')
  appendLog(`${platformLabel} Downloader: stop requested by user.`, 'warn')
  setDownloadProgress(Number(downloadProcessPct?.textContent?.replace('%', '') || 0), 'Stopping download', '// terminating yt-dlp process...', 'stopping')
  const res = await window.metaretry?.stopCurrentProcess?.()
  if (!res?.ok) {
    addDownloadLog(res?.error || 'No active downloader process was found.', 'warn')
    return
  }
  setDownloadConsoleStatus('warn')
  addDownloadLog('Downloader process stopped. Partial files may remain in the save folder.', 'warn')
}

async function startTikTokDownloadQueue(urls, source = 'input', platform = getActiveDownloadPlatform()) {
  if (blockIfProcessingBusy('Download')) return
  const platformMeta = getDownloadPlatformMeta(platform)
  state.downloadSettings = normalizeDownloadSettingsForAudio(state.downloadSettings)
  saveDownloadSettings()
  const status = await refreshDownloadAvailability()
  if (!status?.ok) {
    appendLog(status?.error || 'Internet connection is required for Download.', 'warn')
    addDownloadLog(status?.error || 'Internet connection is required for Download.', 'error')
    setDownloadConsoleStatus('error')
    return
  }
  const downloadRunner = window.metaretry?.downloadMedia || window.metaretry?.downloadTikTok
  if (!downloadRunner) {
    appendLog(`${platformMeta.label} Downloader backend is not available in preload.`, 'error')
    return
  }
  state.isDownloading = true
  state.downloadPlatform = platformMeta.key
  state.downloadPlatformLabel = platformMeta.label
  state.activeProcessLabel = 'Download'
  setDownloadButtonAvailability(state.downloadStatus)
  if (downloadProcessOverlay) downloadProcessOverlay.classList.add('open')
  appendLog(`${platformMeta.label} Downloader: queued ${urls.length} URL${urls.length === 1 ? '' : 's'}.`, 'info')
  addDownloadLog(`Queued ${urls.length} ${platformMeta.label} URL${urls.length === 1 ? '' : 's'} from ${source}.`, 'info')
  setDownloadConsoleStatus('busy')
  setDownloadProgress(3, urls.length > 1 ? `Preparing ${platformMeta.label} queue` : `Preparing ${platformMeta.label} download`, '// checking network and downloader...', 'starting')
  try {
    const result = await downloadRunner({
      platform: platformMeta.key,
      urls,
      outputDir: state.outputDir,
      settings: state.downloadSettings
    })
    if (!result?.ok) {
      appendLog(`${platformMeta.label} download failed: ${result?.error || 'Unknown error.'}`, 'error')
      addDownloadLog(`Download failed: ${result?.error || 'Unknown error.'}`, 'error')
      setDownloadConsoleStatus('error')
      setDownloadProgress(100, 'Download failed', `// ${result?.error || 'Unknown error.'}`, 'failed')
      setTimeout(() => {
        if (downloadProcessOverlay) downloadProcessOverlay.classList.remove('open')
        state.isDownloading = false
        setDownloadButtonAvailability(state.downloadStatus)
        setDownloadProgress(0, 'Preparing download', `// analyzing ${platformMeta.label} URL...`, 'starting')
      }, 1400)
      return
    }
    const created = []
    for (const itemResult of result.results || []) {
      const files = itemResult.storedFiles?.length
        ? itemResult.storedFiles
        : (itemResult.files || []).map((filePath) => ({ filePath, storePath: '', name: filePath.split(/[\\/]/).pop() }))
      for (const storedFile of files) {
        const filePath = storedFile.filePath || ''
        const name = storedFile.name || filePath.split(/[\\/]/).pop() || `${platformMeta.label} video ${state.downloadItems.length + created.length + 1}`
        created.push({
          id: `${Date.now()}-${created.length}`,
          platform: platformMeta.label,
          title: name,
          url: itemResult.url,
          quality: /^h\d{3,4}$/i.test(String(state.downloadSettings.quality || ''))
            ? `${String(state.downloadSettings.quality || '').replace(/^h/i, '')}p`
            : state.downloadSettings.quality,
          format: state.downloadSettings.format,
          filePath,
          storePath: storedFile.storePath || '',
          size: Number(storedFile.size || 0),
          savedAt: new Date().toISOString()
        })
      }
      if (itemResult.watermarkFallback) {
        addDownloadLog('This video may include a watermark because the platform did not provide a clean source. The download was completed with the available version.', 'warn')
      }
    }
    if (!created.length) {
      appendLog(`${platformMeta.label} download completed, but no output file was reported.`, 'warn')
      addDownloadLog('Download completed, but no output file was reported. Check the selected save location.', 'warn')
      setDownloadConsoleStatus('warn')
    } else {
      state.downloadItems.unshift(...created)
      const firstItem = created[0]
      previewDownloadItem(firstItem)
      if (downloadPreviewMeta) downloadPreviewMeta.textContent = `${firstItem.format.toUpperCase()} - ${firstItem.quality} - saved to ${result.outputDir}`
      renderDownloadList()
      addDownloadHistoryItems(created)
      appendLog(`${platformMeta.label} download complete: ${created.length} file${created.length === 1 ? '' : 's'} saved.`, 'success')
      addDownloadLog(`Saved ${created.length} file${created.length === 1 ? '' : 's'} successfully.`, 'success')
      setDownloadConsoleStatus('success')
    }
  } catch (err) {
    appendLog(`${platformMeta.label} download crashed: ${err?.message || err}`, 'error')
    addDownloadLog(`Downloader crashed: ${err?.message || err}`, 'error')
    setDownloadConsoleStatus('error')
  } finally {
    if (downloadProcessOverlay) downloadProcessOverlay.classList.remove('open')
    state.isDownloading = false
    state.activeProcessLabel = ''
    setDownloadButtonAvailability(state.downloadStatus)
    setDownloadProgress(0, 'Preparing download', `// analyzing ${platformMeta.label} URL...`, 'starting')
  }
}

async function runTiktokDownloadUi() {
  if (state.isDownloading) return
  state.downloadSettings = normalizeDownloadSettingsForAudio(state.downloadSettings)
  saveDownloadSettings()
  if (state.activeSub && !['download-tiktok', 'download-instagram', 'download-facebook', 'download-youtube', 'download-pinterest'].includes(state.activeSub)) {
    appendLog('This downloader is not wired yet for the selected platform.', 'warn')
    return
  }
  const platform = getActiveDownloadPlatform()
  const platformMeta = getDownloadPlatformMeta(platform)
  const batchEnabled = Boolean(state.downloadSettings?.batchUrls)
  const allParts = String(downloadUrlInput?.value || '')
    .split(/[\n\r\t, ]+/)
    .map((url) => url.trim())
    .filter(Boolean)
  const urls = parseDownloadUrls(downloadUrlInput?.value || '', batchEnabled)
  const invalid = urls.filter((url) => !isValidDownloadUrlForPlatform(url, platform))
  if (!urls.length) {
    markDownloadUrlInvalid(batchEnabled
      ? `${platformMeta.label} Downloader: paste at least one valid ${platformMeta.label} URL.`
      : `${platformMeta.label} Downloader: paste a valid ${platformMeta.label} URL first.`)
    addDownloadLog(`No valid ${platformMeta.label} URL was provided. Paste a public ${platformMeta.label} video link and try again.`, 'warn')
    return
  }
  if (!batchEnabled && allParts.length > 1) {
    markDownloadUrlInvalid(`Batch URLs is disabled. Enable it in Download Setting to download multiple ${platformMeta.label} links.`)
    addDownloadLog('Multiple URLs detected, but Batch URLs is disabled in Download Setting.', 'warn')
    return
  }
  if (batchEnabled && allParts.length > 10) {
    markDownloadUrlInvalid(`Batch limit is 10 ${platformMeta.label} URLs per queue. Remove extra links and try again.`)
    addDownloadLog(`Batch limit exceeded. Keep the queue at 10 ${platformMeta.label} URLs or fewer.`, 'warn')
    return
  }
  if (invalid.length) {
    markDownloadUrlInvalid(`${platformMeta.label} Downloader: ${invalid.length} invalid link(s). Only ${platformMeta.hostText} are accepted.`)
    addDownloadLog(`${invalid.length} invalid link(s). Only public ${platformMeta.hostText} are accepted.`, 'error')
    return
  }
  const selectedQuality = String(state.downloadSettings?.quality || 'best').toLowerCase()
  if (/^h\d{3,4}$/.test(selectedQuality)) {
    if (urls.length > 1) {
      addDownloadLog('Exact per-video quality is supported for one URL at a time. Use single URL or switch to Best/1080/720.', 'warn')
      appendLog('Batch + exact quality is not allowed. Use single URL for exact resolution download.', 'warn')
      return
    }
    const catalog = state.downloadQualityCatalog?.[platform]
    const firstUrl = urls[0] || ''
    const exactExists = Boolean(catalog?.options?.some((opt) => String(opt.value || '').toLowerCase() === selectedQuality))
    if (!catalog || !exactExists || !catalog.sourceUrl || normalizeSingleDownloadUrl(catalog.sourceUrl) !== normalizeSingleDownloadUrl(firstUrl)) {
      addDownloadLog(`Exact quality ${selectedQuality.replace(/^h/, '')}p requires scanning this URL first.`, 'warn')
      appendLog(`Run "Scan Quality" for this ${platformMeta.label} URL before downloading with exact quality.`, 'warn')
      return
    }
  }
  await startTikTokDownloadQueue(urls, 'input', platform)
}

async function pasteDownloadUrl() {
  if (!downloadUrlInput) return
  try {
    const text = await navigator.clipboard?.readText?.()
    if (text) {
      const batchEnabled = Boolean(state.downloadSettings?.batchUrls)
      if (batchEnabled) {
        insertDownloadUrls(text)
      } else {
        downloadUrlInput.value = normalizeSingleDownloadUrl(text)
      }
      appendLog(batchEnabled ? 'Pasted URL queue from clipboard.' : 'Pasted one URL from clipboard.', 'info')
    }
  } catch {
    appendLog('Clipboard paste is not available. Paste the URL manually.', 'warn')
  }
}

function insertDownloadUrls(text) {
  if (!downloadUrlInput) return
  const incoming = parseDownloadUrls(text, true)
  if (!incoming.length) return
  const current = String(downloadUrlInput.value || '')
  const before = current.slice(0, downloadUrlInput.selectionStart ?? current.length)
  const after = current.slice(downloadUrlInput.selectionEnd ?? current.length)
  const needsBeforeNewline = before.trim() && !before.endsWith('\n')
  const needsAfterNewline = after.trim() && !after.startsWith('\n')
  const next = `${before}${needsBeforeNewline ? '\n' : ''}${incoming.join('\n')}${needsAfterNewline ? '\n' : ''}${after}`
  const limited = parseDownloadUrls(next, true)
  downloadUrlInput.value = limited.join('\n')
  const end = downloadUrlInput.value.length
  downloadUrlInput.setSelectionRange(end, end)
  if (limited.length >= 10 && parseDownloadUrls(next, true).length >= 10) {
    addDownloadLog('Batch queue updated. Limit is 10 URLs maximum.', 'info')
  }
}

if (checkRunBtn) {
  addPressFx(checkRunBtn)
  checkRunBtn.addEventListener('click', () => {
    void runCheckMetadata()
  })
}

if (checkSettingsApply) {
  addPressFx(checkSettingsApply)
  checkSettingsApply.addEventListener('click', applyCheckSettingsFromUi)
}

if (checkSettingsCancel) {
  addPressFx(checkSettingsCancel)
  checkSettingsCancel.addEventListener('click', closeCheckSettings)
}

if (checkSettingsClose) {
  addPressFx(checkSettingsClose)
  checkSettingsClose.addEventListener('click', closeCheckSettings)
}

if (checkSettingsOverlay) {
  checkSettingsOverlay.addEventListener('click', (event) => {
    if (event.target === checkSettingsOverlay || event.target.classList.contains('tool-settings-backdrop')) {
      closeCheckSettings()
    }
  })
}

if (downloadStartBtn) {
  addPressFx(downloadStartBtn)
  downloadStartBtn.addEventListener('click', () => {
    void runTiktokDownloadUi()
  })
}

if (resizePresetGrid) {
  resizePresetGrid.addEventListener('click', (event) => {
    const btn = event.target.closest('.rv-preset')
    if (!btn) return
    resizePresetGrid.querySelectorAll('.rv-preset').forEach((item) => item.classList.remove('active'))
    btn.classList.add('active')
    if (resizeWidth) resizeWidth.value = btn.dataset.w || '1080'
    if (resizeHeight) resizeHeight.value = btn.dataset.h || '1920'
    if (resizePresetLabel) resizePresetLabel.textContent = `${btn.querySelector('span')?.textContent || ''} ${btn.querySelector('b')?.textContent || ''}`.trim()
    updateResizeSummary()
    updateResizeApplyState()
    appendLog(`Resize preset selected: ${resizePresetLabel?.textContent || 'custom'}`, 'info')
  })
}

;[resizeWidth, resizeHeight].filter(Boolean).forEach((el) => {
  el.addEventListener('keydown', (event) => {
    const blocked = ['e', 'E', '+', '-', '.', ',', ' ']
    if (blocked.includes(event.key)) event.preventDefault()
  })
  el.addEventListener('input', () => {
    el.value = String(el.value || '').replace(/[^\d]/g, '').slice(0, 4)
    resizePresetGrid?.querySelectorAll('.rv-preset').forEach((item) => item.classList.remove('active'))
    if (resizePresetLabel) resizePresetLabel.textContent = 'Manual size'
    updateResizeSummary()
    updateResizeApplyState()
  })
  el.addEventListener('blur', () => {
    normalizeResizeDimensionInput(el, el === resizeWidth ? 1080 : 1920)
    updateResizeSummary()
    updateResizeApplyState()
  })
})

;[resizeFit, resizeQuality].filter(Boolean).forEach((el) => {
  el.addEventListener('change', () => {
    updateResizeSummary()
    updateResizeApplyState()
  })
})

if (resizeSettingsBtn) {
  addPressFx(resizeSettingsBtn)
  resizeSettingsBtn.addEventListener('click', () => {
    openResizeSettings()
  })
}

if (resizeSettingsClose) {
  addPressFx(resizeSettingsClose)
  resizeSettingsClose.addEventListener('click', () => {
    requestCloseResizeSettings()
  })
}

if (resizeSettingsCancel) {
  addPressFx(resizeSettingsCancel)
  resizeSettingsCancel.addEventListener('click', () => {
    requestCloseResizeSettings()
  })
}

if (resizeSettingsApply) {
  addPressFx(resizeSettingsApply)
  resizeSettingsApply.addEventListener('click', () => {
    applyResizeSettingsAndClose()
  })
}

if (resizeSettingsOverlay) {
  resizeSettingsOverlay.addEventListener('click', (event) => {
    if (event.target === resizeSettingsOverlay || event.target.classList.contains('tool-settings-backdrop')) {
      requestCloseResizeSettings()
    }
  })
}

if (resizeRunBtn) {
  addPressFx(resizeRunBtn)
  resizeRunBtn.addEventListener('click', () => {
    void runResizeVideoTask()
  })
}

if (resizeSelectBtn) {
  addPressFx(resizeSelectBtn)
  resizeSelectBtn.addEventListener('click', async () => {
    await pickInputForCurrentMode()
    state.resizeReadySelectedPaths.clear()
    renderResizeReadyFiles()
    if (state.activeCategory === 'resize') addResizeLog(`${state.inputPaths.length} file(s) in resize queue.`, 'info')
  })
}

if (resizeHistoryBtn) {
  addPressFx(resizeHistoryBtn)
  resizeHistoryBtn.addEventListener('click', () => {
    renderResizeHistory()
    resizeHistoryOverlay?.classList.add('open')
  })
}

if (resizeSettingsSaveToBtn) {
  addPressFx(resizeSettingsSaveToBtn)
  resizeSettingsSaveToBtn.addEventListener('click', async () => {
    await pickOutputDir()
    renderResizeReadyFiles()
    updateResizeApplyState()
    if (state.activeCategory === 'resize' && state.outputDir) addResizeLog(`Output folder selected: ${state.outputDir}`, 'success')
  })
}

if (resizeUnsavedDiscard) {
  addPressFx(resizeUnsavedDiscard)
  resizeUnsavedDiscard.addEventListener('click', discardResizeSettingsChanges)
}

if (resizeUnsavedApply) {
  addPressFx(resizeUnsavedApply)
  resizeUnsavedApply.addEventListener('click', applyResizeSettingsAndClose)
}

if (resizeUnsavedOverlay) {
  resizeUnsavedOverlay.addEventListener('click', (event) => {
    if (event.target === resizeUnsavedOverlay || event.target.classList.contains('tool-unsaved-backdrop')) {
      closeResizeUnsavedDialog()
    }
  })
}

if (resizeReadySelectAll) {
  addPressFx(resizeReadySelectAll)
  resizeReadySelectAll.addEventListener('click', selectAllResizeReadyItems)
}

if (resizeReadyDelete) {
  addPressFx(resizeReadyDelete)
  resizeReadyDelete.addEventListener('click', removeSelectedResizeReadyItems)
}

if (resizeHistoryClose) {
  addPressFx(resizeHistoryClose)
  resizeHistoryClose.addEventListener('click', () => resizeHistoryOverlay?.classList.remove('open'))
}

if (resizeHistorySelectAll) {
  addPressFx(resizeHistorySelectAll)
  resizeHistorySelectAll.addEventListener('click', selectAllResizeHistoryItems)
}

if (resizeHistoryRemove) {
  addPressFx(resizeHistoryRemove)
  resizeHistoryRemove.addEventListener('click', () => {
    void removeSelectedResizeHistoryItems()
  })
}

if (resizeHistoryOverlay) {
  resizeHistoryOverlay.addEventListener('click', (event) => {
    if (event.target === resizeHistoryOverlay || event.target.classList.contains('download-history-backdrop')) {
      resizeHistoryOverlay.classList.remove('open')
    }
  })
}

if (resizeDetailsClose) {
  addPressFx(resizeDetailsClose)
  resizeDetailsClose.addEventListener('click', () => resizeDetailsOverlay?.classList.remove('open'))
}

if (resizeDetailsOverlay) {
  resizeDetailsOverlay.addEventListener('click', (event) => {
    if (event.target === resizeDetailsOverlay || event.target.classList.contains('download-history-backdrop')) {
      resizeDetailsOverlay.classList.remove('open')
    }
  })
}

document.addEventListener('click', (event) => {
  const readySelectTarget = event.target.closest?.('[data-rv-ready-select]')
  if (readySelectTarget) {
    selectResizeReadyItem(readySelectTarget.dataset.rvReadySelect)
    return
  }

  const readyDeleteTarget = event.target.closest?.('[data-rv-ready-delete]')
  if (readyDeleteTarget) {
    removeResizeReadyByPaths([readyDeleteTarget.dataset.rvReadyDelete])
    return
  }

  const histSelectTarget = event.target.closest?.('[data-rv-hist-select]')
  if (histSelectTarget) {
    selectResizeHistoryItem(histSelectTarget.dataset.rvHistSelect)
    return
  }

  const detailTarget = event.target.closest?.('[data-rv-details]')
  if (detailTarget) {
    showResizeDetails(findResizeItem(detailTarget.dataset.rvDetails))
    return
  }

  const restoreTarget = event.target.closest?.('[data-rv-restore]')
  if (restoreTarget) {
    const item = findResizeItem(restoreTarget.dataset.rvRestore)
    if (!item?.storePath) {
      addResizeLog('Internal resize copy is missing. This history item cannot be restored.', 'error')
      return
    }
    if (!state.outputDir) {
      addResizeLog('Choose a save folder before downloading this resize again.', 'warn')
      return
    }
    if (!window.metaretry?.restoreResize) {
      addResizeLog('Resize restore API is not available.', 'error')
      return
    }
    void window.metaretry.restoreResize({
      storePath: item.storePath,
      outputDir: state.outputDir,
      fileName: item.name
    }).then((res) => {
      if (!res?.ok) {
        addResizeLog(res?.error || 'Failed to restore resized file.', 'error')
        return
      }
      addResizeLog(`Downloaded again: ${baseName(res.path)}`, 'success')
      appendLog(`Resize history restored to: ${res.path}`, 'success')
    })
    return
  }

  const target = event.target.closest?.('[data-rv-show]')
  if (!target) return
  const filePath = target.dataset.rvShow
  if (filePath && window.metaretry?.showPath) {
    void window.metaretry.showPath(filePath)
  }
})

if (downloadPasteBtn) {
  addPressFx(downloadPasteBtn)
  downloadPasteBtn.addEventListener('click', () => {
    void pasteDownloadUrl()
  })
}

if (downloadProbeBtn) {
  addPressFx(downloadProbeBtn)
  downloadProbeBtn.addEventListener('click', () => {
    void probeDownloadQualitiesFromInput(true)
  })
}

if (downloadUrlInput) {
  downloadUrlInput.addEventListener('paste', (event) => {
    const text = event.clipboardData?.getData('text') || ''
    if (!text) return
    event.preventDefault()
    const batchEnabled = Boolean(state.downloadSettings?.batchUrls)
    if (batchEnabled) insertDownloadUrls(text)
    else downloadUrlInput.value = normalizeSingleDownloadUrl(text)
    if (!batchEnabled && parseDownloadUrls(text, true).length > 1) {
      addDownloadLog('Single URL mode accepts only one link. Extra pasted links were ignored.', 'warn')
    }
  })
  downloadUrlInput.addEventListener('keydown', (event) => {
    const batchEnabled = Boolean(state.downloadSettings?.batchUrls)
    if (batchEnabled) {
      const tokens = String(downloadUrlInput.value || '').split(/[\n\r\t, ]+/).map((url) => url.trim()).filter(Boolean)
      const hasSelection = downloadUrlInput.selectionStart !== downloadUrlInput.selectionEnd
      if (tokens.length >= 10 && !hasSelection && ['Enter', ' ', ',', 'Tab'].includes(event.key)) {
        event.preventDefault()
        addDownloadLog('Batch limit reached: 10 URLs maximum.', 'warn')
      }
      return
    }
    if (event.key !== 'Enter') return
    event.preventDefault()
    void runTiktokDownloadUi()
  })
  downloadUrlInput.addEventListener('input', () => {
    if (state.downloadSettings?.batchUrls) {
      const tokens = String(downloadUrlInput.value || '')
        .split(/[\n\r\t, ]+/)
        .map((url) => url.trim())
        .filter(Boolean)
      if (tokens.length > 10) {
        downloadUrlInput.value = tokens.slice(0, 10).join('\n')
        addDownloadLog('Batch limit is 10 URLs. Extra links were ignored.', 'warn')
      }
      return
    }
    const firstLine = String(downloadUrlInput.value || '').split(/\r?\n/)[0] || ''
    const single = normalizeSingleDownloadUrl(firstLine)
    if (downloadUrlInput.value !== single) downloadUrlInput.value = single
  })
}

if (downloadDeleteSelected) {
  addPressFx(downloadDeleteSelected)
  downloadDeleteSelected.addEventListener('click', () => {
    void deleteDownloadItems([...state.downloadSelectedIds])
  })
}

if (downloadSelectAll) {
  addPressFx(downloadSelectAll)
  downloadSelectAll.addEventListener('click', selectAllDownloadItems)
}

if (downloadChooseSaveDir) {
  addPressFx(downloadChooseSaveDir)
  downloadChooseSaveDir.addEventListener('click', () => {
    void pickDownloadOutputDir()
  })
}

if (downloadProcessStop) {
  addPressFx(downloadProcessStop)
  downloadProcessStop.addEventListener('click', () => {
    void stopDownloadProcess()
  })
}

if (downloadHistoryBtn) {
  addPressFx(downloadHistoryBtn)
  downloadHistoryBtn.addEventListener('click', openDownloadHistory)
}

if (downloadHistoryClose) {
  addPressFx(downloadHistoryClose)
  downloadHistoryClose.addEventListener('click', closeDownloadHistory)
}

if (downloadHistorySelectAll) {
  addPressFx(downloadHistorySelectAll)
  downloadHistorySelectAll.addEventListener('click', selectAllDownloadHistoryItems)
}

if (downloadHistoryRemove) {
  addPressFx(downloadHistoryRemove)
  downloadHistoryRemove.addEventListener('click', removeDownloadHistoryItems)
}

if (downloadHistoryOverlay) {
  downloadHistoryOverlay.addEventListener('click', (event) => {
    if (event.target === downloadHistoryOverlay || event.target.classList.contains('download-history-backdrop')) closeDownloadHistory()
  })
}

if (downloadPreviewClose) {
  addPressFx(downloadPreviewClose)
  downloadPreviewClose.addEventListener('click', closeStoredDownloadPreview)
}

if (downloadPreviewOverlay) {
  downloadPreviewOverlay.addEventListener('click', (event) => {
    if (event.target === downloadPreviewOverlay || event.target.classList.contains('download-preview-backdrop')) {
      closeStoredDownloadPreview()
    }
  })
}

if (downloadHistoryList) {
  downloadHistoryList.addEventListener('click', (event) => {
    const target = event.target.closest('[data-hist-select], [data-hist-open], [data-hist-download]')
    if (!target) return
    const selectId = target.getAttribute('data-hist-select')
    const openId = target.getAttribute('data-hist-open')
    const downloadId = target.getAttribute('data-hist-download')
    if (selectId) selectDownloadHistoryItem(selectId)
    if (openId) showDownloadItem(openId)
    if (downloadId) redownloadDownloadItem(downloadId, state.downloadHistory)
  })
}

if (downloadList) {
  downloadList.addEventListener('click', (event) => {
    const target = event.target.closest('[data-dl-select], [data-dl-open], [data-dl-download], [data-dl-delete]')
    if (!target) return
    const selectId = target.getAttribute('data-dl-select')
    const openId = target.getAttribute('data-dl-open')
    const downloadId = target.getAttribute('data-dl-download')
    const deleteId = target.getAttribute('data-dl-delete')
    if (selectId) selectDownloadItem(selectId)
    if (openId) showDownloadItem(openId)
    if (downloadId) redownloadDownloadItem(downloadId, state.downloadItems)
    if (deleteId) void deleteDownloadItems([deleteId])
  })
}

if (downloadSettingsApply) {
  addPressFx(downloadSettingsApply)
  downloadSettingsApply.addEventListener('click', applyDownloadSettingsFromUi)
}

if (downloadProbeInSettings) {
  addPressFx(downloadProbeInSettings)
  downloadProbeInSettings.addEventListener('click', () => {
    void probeDownloadQualitiesFromInput(false)
  })
}

if (downloadYtPlaylistLimit) {
  downloadYtPlaylistLimit.addEventListener('input', () => {
    const raw = String(downloadYtPlaylistLimit.value || '')
    const digitsOnly = raw.replace(/[^\d]/g, '')
    const parsed = Number.parseInt(digitsOnly || '0', 10)
    const safe = Number.isFinite(parsed) ? Math.max(0, Math.min(999, parsed)) : 0
    downloadYtPlaylistLimit.value = String(safe)
  })
}

if (downloadFbContentType) {
  downloadFbContentType.addEventListener('change', () => {
    syncFacebookContentTypeUi()
  })
}

if (downloadFormat) {
  downloadFormat.addEventListener('change', () => {
    if (String(downloadFormat.value || '').toLowerCase() === DOWNLOAD_AUDIO_ONLY_FORMAT) {
      if (downloadQuality) downloadQuality.value = 'audio'
      if (downloadVideoCodec) downloadVideoCodec.value = 'auto'
      renderCustomSelect(downloadQuality)
      renderCustomSelect(downloadVideoCodec)
    }
    syncDownloadAudioFocusUi()
  })
}

if (downloadQuality) {
  downloadQuality.addEventListener('change', () => {
    if (String(downloadQuality.value || '').toLowerCase() === 'audio') {
      if (downloadFormat) downloadFormat.value = DOWNLOAD_AUDIO_ONLY_FORMAT
      if (downloadVideoCodec) downloadVideoCodec.value = 'auto'
      renderCustomSelect(downloadFormat)
      renderCustomSelect(downloadVideoCodec)
    }
    syncDownloadAudioFocusUi()
  })
}

if (downloadSettingsCancel) {
  addPressFx(downloadSettingsCancel)
  downloadSettingsCancel.addEventListener('click', closeDownloadSettings)
}

if (downloadSettingsClose) {
  addPressFx(downloadSettingsClose)
  downloadSettingsClose.addEventListener('click', closeDownloadSettings)
}

if (downloadSettingsOverlay) {
  downloadSettingsOverlay.addEventListener('click', (event) => {
    if (event.target === downloadSettingsOverlay || event.target.classList.contains('tool-settings-backdrop')) {
      closeDownloadSettings()
    }
  })
}

if (checkMetaNew) {
  addPressFx(checkMetaNew)
  checkMetaNew.addEventListener('click', () => {
    resetCheckResults()
    setInputFiles([])
    if (checkOverlay) checkOverlay.classList.remove('open')
  })
}

if (checkCloseResult) {
  addPressFx(checkCloseResult)
  checkCloseResult.addEventListener('click', () => {
    if (checkOverlay) checkOverlay.classList.remove('open')
  })
}

if (checkOverlay) {
  checkOverlay.addEventListener('click', (e) => {
    if (e.target === checkOverlay || e.target.classList.contains('check-backdrop')) {
      if (checkStateResult && checkStateResult.hidden) return
      checkOverlay.classList.remove('open')
    }
  })
}

if (checkResultTabs) {
  checkResultTabs.querySelectorAll('[data-check-tab]').forEach((btn) => {
    addPressFx(btn)
    btn.addEventListener('click', () => {
      switchCheckTab(btn.dataset.checkTab || 'result')
    })
  })
}

if (procActionBtn) {
  procActionBtn.addEventListener('click', () => {
    if (state.processState === 'processing') {
      hideOverlayWhileProcessing()
      return
    }
    closeOverlay()
  })
}

if (procStopBtn) {
  procStopBtn.addEventListener('click', () => {
    if (state.processState !== 'processing') return
    if (shouldSkipStopConfirm()) {
      void stopProcessingNow()
      return
    }
    openStopProcessDialog()
  })
}

if (processStopCancel) {
  processStopCancel.addEventListener('click', () => {
    closeStopProcessDialog()
  })
}

if (processStopConfirm) {
  processStopConfirm.addEventListener('click', () => {
    saveStopConfirmPreference(Boolean(processStopDontAsk?.checked))
    closeStopProcessDialog()
    void stopProcessingNow()
  })
}

if (processStopOverlay) {
  processStopOverlay.addEventListener('click', (event) => {
    if (event.target === processStopOverlay || event.target.classList.contains('tool-unsaved-backdrop')) {
      closeStopProcessDialog()
    }
  })
}

window.addEventListener('beforeunload', () => {
  saveCurrentFilePanelState()
})

if (statusPill) {
  statusPill.addEventListener('click', () => {
    if (state.isRunning && state.processState === 'processing' && state.processOverlayHidden) {
      appendLog('Reopened the active processing window.', 'info')
      reopenActiveProcessingOverlay()
    }
  })
}

if (onboardingNextBtn) {
  onboardingNextBtn.addEventListener('click', () => {
    if (onboardingIndex >= ONBOARDING_STEPS.length - 1) {
      playOnboardingBurst()
      setTimeout(() => {
        closeOnboarding()
      }, 380)
      return
    }
    onboardingIndex += 1
    renderOnboardingStep(onboardingIndex)
  })
}

languageButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const nextLang = btn.dataset.lang || 'en'
    setAppLanguage(nextLang, { persist: true })
    closeLanguagePrompt()
    openOnboarding()
  })
})

if (compressPresetGroup) {
  compressPresetGroup.querySelectorAll('.preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyCompressionPreset(state.compressionType, btn.dataset.preset || 'normal')
      syncCompressSettingsUi()
    })
  })
}

if (compressSettingsApply) {
  compressSettingsApply.addEventListener('click', () => {
    applyCompressSettingsFromUi()
  })
}

if (compressSettingsCancel) {
  compressSettingsCancel.addEventListener('click', () => {
    requestCloseCompressSettings()
  })
}

if (compressSettingsClose) {
  compressSettingsClose.addEventListener('click', () => {
    requestCloseCompressSettings()
  })
}

if (compressSettingsOverlay) {
  compressSettingsOverlay.addEventListener('click', (event) => {
    if (event.target === compressSettingsOverlay || event.target.classList.contains('tool-settings-backdrop')) {
      requestCloseCompressSettings()
    }
  })
}

;[
  imageOutputFormat,
  imageMaxWidth,
  imagePreserveQuality,
  pdfProfile,
  pdfColorImageResolution,
  videoTargetFormat,
  videoMaxHeight,
  videoAudioBitrate,
  videoPreserveQuality
].filter(Boolean).forEach((el) => {
  el.addEventListener('change', () => {
    compressionSettingsDirty = true
    if (!compressionSettingsDraft) {
      compressionSettingsDraft = JSON.parse(JSON.stringify(state.compressionSettings))
    }
  })
})

  ;[
    mp4Preset,
    mp4FormatGroup,
    mp4MaxHeight,
    mp4Fps,
    mp4AudioBitrate,
    mp4Faststart,
    imageConvertFormat,
    imageConvertQuality,
    imageConvertMaxWidth,
    mp3OutputFormat,
    mp3Bitrate,
    mp3Channels,
    mp3SampleRate,
    mp3Normalize
  ].filter(Boolean).forEach((el) => {
    el.addEventListener('change', () => {
      convertSettingsDirty = true
      if (!convertSettingsDraft) convertSettingsDraft = JSON.parse(JSON.stringify(state.convertSettings))
      if (el === mp4FormatGroup && !isVideoOutputFormatAvailable(el.value)) {
        el.value = 'empty'
        appendLog('This video format is not available in the current FFmpeg build.', 'warn')
      }
      if (el === imageConvertFormat && !isImageOutputFormatAvailable(el.value)) {
        el.value = 'empty'
        appendLog('This image format is not available in the current FFmpeg build.', 'warn')
      }
      if (el === mp3OutputFormat && !isAudioOutputFormatAvailable(el.value)) {
        el.value = 'empty'
        appendLog('This audio format is not available in the current FFmpeg build.', 'warn')
      }
    })
  })

if (mp4QualityGroup) {
  mp4QualityGroup.querySelectorAll('.preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!convertSettingsDraft) convertSettingsDraft = JSON.parse(JSON.stringify(state.convertSettings))
      convertSettingsDraft.mp4 = { ...convertSettingsDraft.mp4, quality: btn.dataset.q || 'balanced', crf: getMp4CrfForQuality(btn.dataset.q || 'balanced') }
      convertSettingsDirty = true
      syncConvertSettingsUi()
    })
  })
}

if (convertSettingsApply) {
  convertSettingsApply.addEventListener('click', () => {
    applyConvertSettingsFromUi()
  })
}

if (convertSettingsCancel) {
  convertSettingsCancel.addEventListener('click', () => {
    requestCloseConvertSettings()
  })
}

if (convertSettingsClose) {
  convertSettingsClose.addEventListener('click', () => {
    requestCloseConvertSettings()
  })
}

if (convertSettingsOverlay) {
  convertSettingsOverlay.addEventListener('click', (event) => {
    if (event.target === convertSettingsOverlay || event.target.classList.contains('tool-settings-backdrop')) {
      requestCloseConvertSettings()
    }
  })
}

if (convertUnsavedDiscard) {
  convertUnsavedDiscard.addEventListener('click', () => {
    closeConvertUnsavedDialog()
    closeConvertSettings()
  })
}

if (convertUnsavedSave) {
  convertUnsavedSave.addEventListener('click', () => {
    closeConvertUnsavedDialog()
    applyConvertSettingsFromUi()
  })
}

if (convertUnsavedOverlay) {
  convertUnsavedOverlay.addEventListener('click', (event) => {
    if (event.target === convertUnsavedOverlay || event.target.classList.contains('tool-unsaved-backdrop')) {
      closeConvertUnsavedDialog()
    }
  })
}

if (convertFormatRequiredCancel) {
  convertFormatRequiredCancel.addEventListener('click', () => {
    closeConvertFormatRequiredDialog()
  })
}

if (convertFormatRequiredOpen) {
  convertFormatRequiredOpen.addEventListener('click', () => {
    focusConvertOutputFormatSetting()
  })
}

if (convertFormatRequiredOverlay) {
  convertFormatRequiredOverlay.addEventListener('click', (event) => {
    if (event.target === convertFormatRequiredOverlay || event.target.classList.contains('tool-unsaved-backdrop')) {
      closeConvertFormatRequiredDialog()
    }
  })
}

document.addEventListener('click', () => {
  closeAllCustomSelects()
})

if (compressUnsavedDiscard) {
  compressUnsavedDiscard.addEventListener('click', () => {
    closeCompressUnsavedDialog()
    closeCompressSettings()
  })
}

if (compressUnsavedSave) {
  compressUnsavedSave.addEventListener('click', () => {
    closeCompressUnsavedDialog()
    applyCompressSettingsFromUi()
  })
}

if (compressUnsavedOverlay) {
  compressUnsavedOverlay.addEventListener('click', (event) => {
    if (event.target === compressUnsavedOverlay || event.target.classList.contains('tool-unsaved-backdrop')) {
      closeCompressUnsavedDialog()
    }
  })
}

// â”€â”€ CLEAN METADATA SETTINGS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

function loadCleanSettings() {
  try {
    const raw = localStorage.getItem(CLEAN_SETTINGS_KEY)
    if (!raw) return JSON.parse(JSON.stringify(DEFAULT_CLEAN_SETTINGS))
    const parsed = JSON.parse(raw)
    return {
      ...DEFAULT_CLEAN_SETTINGS,
      ...parsed,
      metadataFamilies: {
        ...DEFAULT_CLEAN_SETTINGS.metadataFamilies,
        ...(parsed.metadataFamilies || {})
      }
    }
  } catch {
    return JSON.parse(JSON.stringify(DEFAULT_CLEAN_SETTINGS))
  }
}

function saveCleanSettings() {
  try {
    localStorage.setItem(CLEAN_SETTINGS_KEY, JSON.stringify(state.cleanSettings))
  } catch { }
}

function syncCleanSettingsUi() {
  if (!cleanModeGroup) return
  const s = cleanSettingsDraft || state.cleanSettings
  const isDeep = s.mode === 'deep'
  const families = { ...DEFAULT_CLEAN_SETTINGS.metadataFamilies, ...(s.metadataFamilies || {}) }

  cleanModeGroup.querySelectorAll('.preset-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.mode === s.mode)
  })
  if (cleanFamilyTabs) {
    cleanFamilyTabs.querySelectorAll('.clean-family-tab').forEach((btn) => {
      const family = btn.dataset.family
      const enabled = families[family] !== false
      btn.classList.toggle('active', enabled)
      btn.setAttribute('aria-pressed', enabled ? 'true' : 'false')
    })
  }

  if (cleanVideoGroup) cleanVideoGroup.hidden = !isDeep
  if (cleanImageGroup) cleanImageGroup.hidden = !isDeep
  if (cleanVideoQuality) cleanVideoQuality.value = s.videoQuality || 'balanced'
  if (cleanVideoPreset) cleanVideoPreset.value = s.videoPreset || 'medium'
  if (cleanAudioBitrate) cleanAudioBitrate.value = s.audioBitrate || '192k'
  if (cleanImageFormat) cleanImageFormat.value = s.imageFormat || 'keep'
  if (cleanImageMaxWidth) cleanImageMaxWidth.value = s.imageMaxWidth || '0'
  if (cleanAntiFingerprint) cleanAntiFingerprint.checked = Boolean(s.antiFingerprint)
  if (cleanVerifyOutput) cleanVerifyOutput.checked = Boolean(s.verifyOutput)
  if (cleanResetFileDates) cleanResetFileDates.checked = Boolean(s.resetFileDates)
  if (cleanSizeOptimized) cleanSizeOptimized.checked = Boolean(s.sizeOptimized)
  if (cleanTiktokProfile) cleanTiktokProfile.checked = Boolean(s.tiktokProfile)
  if (cleanTiktokNormalizeFps) cleanTiktokNormalizeFps.checked = Boolean(s.tiktokNormalizeFps)
  if (cleanTiktokNormalizeAudio) cleanTiktokNormalizeAudio.checked = Boolean(s.tiktokNormalizeAudio)
  if (cleanTiktokRebuildContainer) cleanTiktokRebuildContainer.checked = Boolean(s.tiktokRebuildContainer)

  const tiktokLocked = !Boolean(s.tiktokProfile)
    ;[cleanTiktokNormalizeFps, cleanTiktokNormalizeAudio, cleanTiktokRebuildContainer].forEach((el) => {
      if (el) {
        el.disabled = tiktokLocked
        el.closest('.tool-switch-row')?.classList.toggle('is-disabled', tiktokLocked)
      }
    })

  if (cleanModeNote) {
    const tiktokBits = []
    if (s.tiktokProfile) {
      if (s.tiktokNormalizeFps) tiktokBits.push('30 FPS')
      if (s.tiktokNormalizeAudio) tiktokBits.push('48 kHz stereo')
      if (s.tiktokRebuildContainer) tiktokBits.push('container rebuild')
    }
    const sizeText = s.sizeOptimized
      ? ' Size optimized clean is active, so exports try to stay closer to compressed-file sizes.'
      : ''
    cleanModeNote.textContent = isDeep
      ? `Deep mode fully re-encodes the file - removes metadata, UUIDs, GPS data, and hidden structural clues.${s.tiktokProfile ? ` TikTok hardening is active${tiktokBits.length ? ` (${tiktokBits.join(', ')})` : ''}.` : ''}${sizeText}`
      : 'Quick mode copies streams and strips container metadata only. Fast but less thorough.'
  }
}

function readCleanSettingsUi() {
  const activeMode = cleanModeGroup?.querySelector('.preset-btn.active')?.dataset.mode || 'deep'
  const metadataFamilies = { ...DEFAULT_CLEAN_SETTINGS.metadataFamilies }
  if (cleanFamilyTabs) {
    cleanFamilyTabs.querySelectorAll('.clean-family-tab').forEach((btn) => {
      metadataFamilies[btn.dataset.family] = btn.classList.contains('active')
    })
  }
  return {
    mode: activeMode,
    metadataFamilies,
    videoQuality: cleanVideoQuality?.value || 'balanced',
    videoPreset: cleanVideoPreset?.value || 'medium',
    audioBitrate: cleanAudioBitrate?.value || '192k',
    imageFormat: cleanImageFormat?.value || 'keep',
    imageMaxWidth: cleanImageMaxWidth?.value || '0',
    antiFingerprint: Boolean(cleanAntiFingerprint?.checked),
    verifyOutput: Boolean(cleanVerifyOutput?.checked),
    resetFileDates: Boolean(cleanResetFileDates?.checked),
    sizeOptimized: Boolean(cleanSizeOptimized?.checked),
    tiktokProfile: Boolean(cleanTiktokProfile?.checked),
    tiktokNormalizeFps: Boolean(cleanTiktokNormalizeFps?.checked),
    tiktokNormalizeAudio: Boolean(cleanTiktokNormalizeAudio?.checked),
    tiktokRebuildContainer: Boolean(cleanTiktokRebuildContainer?.checked)
  }
}

function setCleanFamilyTab(name) {
  if (!cleanFamilyTabs) return
  document.querySelectorAll('.clean-family-pane').forEach((pane) => {
    pane.classList.toggle('active', pane.id === `cleanFamily-${name}`)
  })
}

function toggleCleanFamily(name) {
  if (!cleanFamilyTabs || !name) return
  if (!cleanSettingsDraft) cleanSettingsDraft = JSON.parse(JSON.stringify(state.cleanSettings))
  cleanSettingsDraft.metadataFamilies = {
    ...DEFAULT_CLEAN_SETTINGS.metadataFamilies,
    ...(cleanSettingsDraft.metadataFamilies || {})
  }
  const enabledCount = Object.values(cleanSettingsDraft.metadataFamilies).filter(Boolean).length
  const next = cleanSettingsDraft.metadataFamilies[name] === false
  if (!next && enabledCount <= 1) {
    appendLog('Clean settings: at least one metadata family must stay enabled.', 'warn')
    return
  }
  cleanSettingsDraft.metadataFamilies[name] = next
  cleanSettingsDirty = true
  syncCleanSettingsUi()
  setCleanFamilyTab(name)
}

function openCleanSettings() {
  if (!cleanSettingsOverlay) return
  cleanSettingsDraft = JSON.parse(JSON.stringify(state.cleanSettings))
  cleanSettingsDirty = false
  syncCleanSettingsUi()
  setCleanFamilyTab('document')
  cleanSettingsOverlay.classList.add('open')
}

function closeCleanSettings() {
  if (!cleanSettingsOverlay) return
  cleanSettingsOverlay.classList.remove('open')
  cleanSettingsDraft = null
  cleanSettingsDirty = false
}

function openCleanUnsavedDialog() {
  if (!cleanUnsavedOverlay) return
  cleanUnsavedOverlay.classList.add('open')
}

function closeCleanUnsavedDialog() {
  if (!cleanUnsavedOverlay) return
  cleanUnsavedOverlay.classList.remove('open')
}

function requestCloseCleanSettings() {
  if (cleanSettingsDirty) {
    openCleanUnsavedDialog()
    return
  }
  closeCleanSettings()
}

function applyCleanSettingsFromUi() {
  cleanSettingsDraft = readCleanSettingsUi()
  state.cleanSettings = JSON.parse(JSON.stringify(cleanSettingsDraft))
  saveCleanSettings()
  cleanSettingsDirty = false

  const tiktokParts = [
    state.cleanSettings.tiktokNormalizeFps ? 'FPS' : '',
    state.cleanSettings.tiktokNormalizeAudio ? 'AUDIO' : '',
    state.cleanSettings.tiktokRebuildContainer ? 'CONTAINER' : ''
  ].filter(Boolean)
  const tiktokProfileState = state.cleanSettings.tiktokProfile
    ? `AGGRESSIVE${tiktokParts.length ? ` (${tiktokParts.join(', ')})` : ''}`
    : 'OFF'

  appendLog(`Clean settings updated. Mode: ${state.cleanSettings.mode.toUpperCase()} | Verify: ${state.cleanSettings.verifyOutput ? 'ON' : 'OFF'} | Size optimized: ${state.cleanSettings.sizeOptimized ? 'ON' : 'OFF'} | TikTok: ${tiktokProfileState} | Anti-FP: ${state.cleanSettings.antiFingerprint ? 'ON' : 'OFF'}`, 'success')
  const familyText = Object.entries(state.cleanSettings.metadataFamilies || {})
    .filter(([, enabled]) => enabled)
    .map(([name]) => name.toUpperCase())
    .join(', ')
  appendLog(`Clean metadata families enabled: ${familyText || 'none'}`, 'info')
  closeCleanSettings()
}

function appendCleanVerificationReport(name, result) {
  const report = result?.verificationReport
  if (!report) return
  const before = Number(report.beforeFields ?? 0)
  const after = Number(report.afterFields ?? 0)
  const riskBefore = Math.round(Number(report.beforeRisk ?? 0))
  const riskAfter = Math.round(Number(report.afterRisk ?? 0))
  appendLog(`Verification report: ${name} | fields ${before} -> ${after} | risk ${riskBefore}% -> ${riskAfter}%`, after === 0 ? 'success' : 'warn')
  if (report.removedGroups) {
    appendLog(`Removed groups: ${report.removedGroups}`, 'info')
  }
  if (report.profile) {
    appendLog(`Profile: ${report.profile}`, 'info')
  }
}

function appendCleanFailureHint(message) {
  const msg = String(message || '')
  if (!msg.toLowerCase().includes('output verification failed')) return
  appendLog('Hint: some metadata is still present in the exported file. Re-run the task with Deep mode, Verify output enabled, and the aggressive TikTok profile if needed.', 'warn')
  appendLog('If this happens often with the same file type, the cleaner profile for that format likely needs stronger handling rather than a simple retry.', 'warn')
}

function updateCleanDraftAndUi(syncUi = false) {
  cleanSettingsDirty = true
  cleanSettingsDraft = readCleanSettingsUi()
  if (syncUi) syncCleanSettingsUi()
}

// â”€â”€ RUN CLEAN TASK â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

async function runCleanTask() {
  if (blockIfProcessingBusy('Clean Metadata')) return
  if (state.activeCategory !== 'cleaner') {
    startProcess(0)
    appendLog('This action is only available in Cleaner category.', 'warn')
    errorStep(0, 'Not in Cleaner mode.')
    showError('Not in Cleaner mode.')
    return
  }
  if (state.inputPaths.length === 0) {
    startProcess(0)
    appendLog('Please select at least one input file.', 'error')
    setStatus('error')
    errorStep(0, 'No input files selected.')
    showError('No input files selected.')
    return
  }
  if (!state.isConfirmed || state.confirmedPaths.size === 0) {
    startProcess(0)
    appendLog('Select file(s) in the panel and click Confirm first.', 'error')
    setStatus('error')
    errorStep(1, 'No confirmed files.')
    showError('No confirmed files.')
    return
  }
  if (!state.outputDir) {
    startProcess(0)
    appendLog('Please select an output folder first.', 'error')
    setStatus('error')
    errorStep(1, 'Output folder is missing.')
    showError('Output folder is missing.')
    return
  }
  if (!window.metaretry?.cleanMetadata) {
    startProcess(0)
    appendLog('Clean API is not available.', 'error')
    setStatus('error')
    errorStep(0, 'Clean API unavailable.')
    showError('Clean API unavailable.')
    return
  }

  state.isRunning = true
  state.activeProcessLabel = 'Clean Metadata'
  runBtn.disabled = true
  setStatus('processing')

  const queue = state.inputPaths.filter((p) => state.confirmedPaths.has(p))
  const isBatch = queue.length > 1
  const stamp = new Date().toISOString().replace(/[-:T]/g, '').slice(0, 14)
  const batchFolderName = isBatch ? `Metaretry_Clean_${stamp}` : ''
  startProcess(queue.length)

  const taskSettings = { ...state.cleanSettings }
  appendLog(`Starting Clean Metadata for ${queue.length} file(s)...`)
  appendLog(`Mode: ${taskSettings.mode.toUpperCase()} | Verify: ${taskSettings.verifyOutput ? 'ON' : 'OFF'} | Reset dates: ${taskSettings.resetFileDates ? 'ON' : 'OFF'} | Size optimized: ${taskSettings.sizeOptimized ? 'ON' : 'OFF'} | TikTok: ${taskSettings.tiktokProfile ? 'AGGRESSIVE' : 'OFF'} | Anti-Fingerprint: ${taskSettings.antiFingerprint ? 'ON' : 'OFF'}`, 'info')
  if (taskSettings.tiktokProfile) {
    appendLog(`TikTok hardening: FPS ${taskSettings.tiktokNormalizeFps ? 'ON' : 'OFF'} | Audio ${taskSettings.tiktokNormalizeAudio ? 'ON' : 'OFF'} | Container ${taskSettings.tiktokRebuildContainer ? 'ON' : 'OFF'}`, 'info')
  }
  if (isBatch) appendLog(`Batch mode: outputs saved inside "${batchFolderName}"`, 'info')

  completeStep(0)
  activateStep(1)
  procSubtitleEl.textContent = '// scanning selected files...'
  setProgress(10)
  setEtaText('estimating...')

  let successCount = 0
  let failCount = 0

  for (let i = 0; i < queue.length; i += 1) {
    if (state.processCancelRequested) {
      appendLog('Process cancelled by user.', 'warn')
      break
    }
    const inputPath = queue[i]
    const name = baseName(inputPath)
    if (i === 0) {
      completeStep(1)
      activateStep(2)
    }
    procSubtitleEl.textContent = `// [${i + 1}/${queue.length}] cleaning ${name}`
    appendLog(`[${i + 1}/${queue.length}] Cleaning: ${name}`)

    try {
      const result = await window.metaretry.cleanMetadata({
        jobType: 'clean',
        inputPath,
        outputDir: state.outputDir,
        outputSubdir: batchFolderName,
        settings: taskSettings
      })
      if (result?.canceled) {
        state.processCancelRequested = true
        appendLog(`Stopped: ${name}. Active processing was terminated by user.`, 'warn')
        errorStep(state.processIndex, 'Processing stopped by user.')
        showError('Processing stopped by user.')
        break
      }
      if (result?.ok) {
        successCount += 1
        state.completedFiles += 1
        updateRealProgress()
        appendLog(`Done: ${result.outputPath}`, 'success')
        if (Array.isArray(result.warnings)) {
          result.warnings.forEach((warning) => appendLog(String(warning), 'warn'))
        }
        appendCleanVerificationReport(name, result)
      } else {
        failCount += 1
        const msg = result?.error || 'Unknown error'
        appendLog(`Failed: ${name} â€” ${msg}`, 'error')
        appendCleanFailureHint(msg)
        errorStep(state.processIndex, msg)
        if (result?.stderr) appendLog(String(result.stderr).trim().slice(-220), 'warn')
        showError(msg)
        break
      }
    } catch (err) {
      failCount += 1
      const msg = err?.message || String(err)
      appendLog(`Failed: ${name} â€” ${msg}`, 'error')
      appendCleanFailureHint(msg)
      errorStep(state.processIndex, msg)
      showError(msg)
      break
    }
  }

  const wasCancelled = state.processCancelRequested
  const hasError = failCount > 0
  if (!hasError && !wasCancelled) {
    completeStep(2)
    activateStep(3)
    procSubtitleEl.textContent = '// finalizing outputs...'
    setProgress(94)
    completeStep(3)
    activateStep(4)
    procSubtitleEl.textContent = '// verifying integrity...'
    setProgress(98)
    completeStep(4)
    setProgress(100)
  }
  if (wasCancelled) {
    appendLog('Clean Metadata was stopped by user. The interrupted file may be incomplete.', 'warn')
    setStatus('ready')
  } else {
    appendLog(`Clean finished. Success: ${successCount}, Failed: ${failCount}`, hasError ? 'warn' : 'success')
    setStatus(hasError ? 'error' : 'ready')
    if (!hasError) showSuccess()
  }
  runBtn.disabled = false
  state.isRunning = false
  state.activeProcessLabel = ''
  state.processStopPending = false
  updateRunAvailability()
}

// â”€â”€ CLEAN SETTINGS EVENT LISTENERS â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€

if (cleanModeGroup) {
  cleanModeGroup.querySelectorAll('.preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!cleanSettingsDraft) cleanSettingsDraft = JSON.parse(JSON.stringify(state.cleanSettings))
      cleanSettingsDraft.mode = btn.dataset.mode || 'deep'
      cleanSettingsDirty = true
      cleanModeGroup.querySelectorAll('.preset-btn').forEach((b) => b.classList.remove('active'))
      btn.classList.add('active')
      syncCleanSettingsUi()
    })
  })
}

;[cleanVideoQuality, cleanVideoPreset, cleanAudioBitrate, cleanImageFormat, cleanImageMaxWidth, cleanAntiFingerprint, cleanVerifyOutput, cleanResetFileDates, cleanSizeOptimized, cleanTiktokProfile, cleanTiktokNormalizeFps, cleanTiktokNormalizeAudio, cleanTiktokRebuildContainer]
  .filter(Boolean)
  .forEach((el) => {
    el.addEventListener('change', () => {
      updateCleanDraftAndUi(
        el === cleanTiktokProfile ||
        el === cleanTiktokNormalizeFps ||
        el === cleanTiktokNormalizeAudio ||
        el === cleanTiktokRebuildContainer
      )
    })
  })

if (cleanFamilyTabs) {
  cleanFamilyTabs.querySelectorAll('.clean-family-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      toggleCleanFamily(btn.dataset.family || 'document')
    })
  })
}

if (cleanSettingsApply) {
  cleanSettingsApply.addEventListener('click', () => { applyCleanSettingsFromUi() })
}
if (cleanSettingsCancel) {
  cleanSettingsCancel.addEventListener('click', () => { requestCloseCleanSettings() })
}
if (cleanSettingsClose) {
  cleanSettingsClose.addEventListener('click', () => { requestCloseCleanSettings() })
}
if (cleanSettingsOverlay) {
  cleanSettingsOverlay.addEventListener('click', (e) => {
    if (e.target === cleanSettingsOverlay || e.target.classList.contains('tool-settings-backdrop')) {
      requestCloseCleanSettings()
    }
  })
}
if (cleanUnsavedDiscard) {
  cleanUnsavedDiscard.addEventListener('click', () => { closeCleanUnsavedDialog(); closeCleanSettings() })
}
if (cleanUnsavedSave) {
  cleanUnsavedSave.addEventListener('click', () => { closeCleanUnsavedDialog(); applyCleanSettingsFromUi() })
}
if (cleanUnsavedOverlay) {
  cleanUnsavedOverlay.addEventListener('click', (e) => {
    if (e.target === cleanUnsavedOverlay || e.target.classList.contains('tool-unsaved-backdrop')) {
      closeCleanUnsavedDialog()
    }
  })
}

if (window.electronAPI?.onProcessComplete) {
  window.electronAPI.onProcessComplete(() => {
    showSuccess()
  })
}

if (window.electronAPI?.onProcessError) {
  window.electronAPI.onProcessError((msg) => {
    const errorMsg = String(msg || 'Unknown backend error')
    errorStep(state.processIndex, errorMsg)
    showError(errorMsg)
    addLog(`[ERROR] ${errorMsg}`, 'error')
  })
}

if (window.electronAPI?.onProgressUpdate) {
  window.electronAPI.onProgressUpdate((pct, stepIndex) => {
    setProgress(pct)
    const doneIdx = Number(stepIndex) - 1
    if (doneIdx >= 0) completeStep(doneIdx)
    if (doneIdx + 1 < PROCESS_STEPS.length) activateStep(doneIdx + 1)
  })
}

if (clearConsole) {
  clearConsole.addEventListener('click', () => {
    consoleBody.innerHTML = ''
    setStatus('ready')
    appendLog('Console cleared')
  })
}

if (btnSelectAll) {
  btnSelectAll.addEventListener('click', () => {
    state.selectedPaths = new Set(state.inputPaths)
    invalidateConfirmState()
    persistAndRenderFilePanel()
  })
}

if (btnDelete) {
  btnDelete.addEventListener('click', () => {
    const before = state.inputPaths.length
    removeSelectedFiles()
    const removed = before - state.inputPaths.length
    appendLog(`Removed ${removed} file(s) from panel.`, removed > 0 ? 'warn' : 'info')
    if (state.activeCategory === 'resize') {
      const ui = getUiCopy(currentLang)
      const isVideoResize = state.activeSub === 'resize-video'
      const resizeType = isVideoResize ? getLangPack(currentLang).sidebar.resizeVideo : getLangPack(currentLang).sidebar.resizeImage
      infoTextEl.textContent = state.inputPaths.length > 0
        ? ui.resizeInfoReady(state.inputPaths.length, resizeType.toLowerCase())
        : ui.resizeInfoIdle(resizeType.toLowerCase())
    } else {
      const actionName = state.activeCategory === 'compress'
        ? getCompressionTypeLabel().toLowerCase()
        : state.activeCategory === 'cleaner'
          ? 'clean'
          : 'convert'
      infoTextEl.textContent = state.inputPaths.length > 0
        ? `${state.inputPaths.length} file(s) ready for ${actionName}.`
        : `No files selected for ${actionName}.`
    }
  })
}

if (btnConfirm) {
  btnConfirm.addEventListener('click', () => {
    if (!['convert', 'compress', 'cleaner', 'resize'].includes(state.activeCategory)) return
    if (state.selectedPaths.size === 0) {
      appendLog('Select at least one file before confirm.', 'warn')
      updateRunAvailability()
      return
    }
    const needsOutput = !(state.activeCategory === 'cleaner' && state.activeSub === 'check-metadata')
    if (needsOutput && !state.outputDir) {
      appendLog('Select output folder before confirm.', 'warn')
      updateRunAvailability()
      return
    }
    state.isConfirmed = true
    state.confirmedPaths = new Set(state.selectedPaths)
    saveCurrentFilePanelState()
    updateRunAvailability()
    if (state.confirmedPaths.size !== state.lastConfirmedCount) {
      appendLog(`Confirmed ${state.confirmedPaths.size} file(s) for next run.`, 'info')
      state.lastConfirmedCount = state.confirmedPaths.size
    }
  })
}

;[...document.querySelectorAll('button')].forEach(addPressFx)

{
  currentLang = getSavedLanguage()
  applyStaticTranslations()
  ensureSubDots()
  bindNavRipple()
  state.outputDir = loadOutputDir()
  state.compressionSettings = loadCompressionSettings()
  state.convertSettings = loadConvertSettings()
  state.cleanSettings = loadCleanSettings()
  state.checkSettings = loadCheckSettings()
  state.downloadSettings = loadDownloadSettings()
  state.downloadHistory = loadDownloadHistory()
  state.resizeHistory = loadResizeHistory()
  if (window.metaretry?.onDownloadProgress) window.metaretry.onDownloadProgress(handleDownloadProgress)
  enhanceCustomSelect(mp3OutputFormat)
  enhanceCustomSelect(mp4FormatGroup)
  enhanceCustomSelect(imageConvertFormat)
  enhanceCustomSelect(downloadQuality)
  enhanceCustomSelect(downloadFormat)
  enhanceCustomSelect(downloadVideoCodec)
  enhanceCustomSelect(downloadFilename)
  enhanceCustomSelect(downloadFbContentType)
  enhanceCustomSelect(downloadFbPostMedia)
  enhanceCustomSelect(downloadFbCookiesBrowser)
  enhanceCustomSelect(downloadYtPlaylistMode)
  enhanceCustomSelect(resizeFit)
  enhanceCustomSelect(resizeQuality)
  const persistedResizeSettings = loadResizeSettings()
  if (persistedResizeSettings) {
    restoreResizeSettingsFromSnapshot(JSON.stringify(persistedResizeSettings))
  }
  void loadConvertCapabilities()
  const activeCategory = document.querySelector('.cat-btn.active')?.dataset.category || 'cleaner'
  const activeSubBtn = document.querySelector('.sub-btn.active')
  state.activeSub = activeSubBtn?.dataset?.sub || 'clean-metadata'
  syncSubListsVisibility(activeCategory)
  updateCategoryUI(activeCategory, activeSubBtn?.textContent?.replace('-', '').trim())
  void refreshDownloadAvailability()
  window.addEventListener('online', () => void refreshDownloadAvailability())
  window.addEventListener('offline', () => void refreshDownloadAvailability())
}

window.addEventListener('beforeunload', () => {
  try {
    if (compressionSettingsDirty && compressionSettingsDraft) {
      state.compressionSettings = JSON.parse(JSON.stringify(compressionSettingsDraft))
    }
    saveCompressionSettings()
  } catch {}
  try {
    if (convertSettingsDirty && convertSettingsDraft) {
      state.convertSettings = JSON.parse(JSON.stringify(convertSettingsDraft))
    }
    saveConvertSettings()
  } catch {}
  try {
    if (cleanSettingsDirty && cleanSettingsDraft) {
      state.cleanSettings = JSON.parse(JSON.stringify(cleanSettingsDraft))
    } else {
      state.cleanSettings = readCleanSettingsUi()
    }
    saveCleanSettings()
  } catch {}
  try {
    state.checkSettings = readCheckSettingsUi()
    saveCheckSettings()
  } catch {}
  try {
    state.downloadSettings = normalizeDownloadSettingsForAudio(readDownloadSettingsUi())
    saveDownloadSettings()
  } catch {}
  try {
    saveResizeSettings()
  } catch {}
  try {
    saveOutputDir()
  } catch {}
})

setStatus('ready')
triggerPageAnim()
showCompressModeRow(false)
renderFilePanel()
appendLog('Menu loaded successfully')
if (shouldShowLanguagePrompt()) openLanguagePrompt()
else if (shouldShowOnboarding()) openOnboarding()
