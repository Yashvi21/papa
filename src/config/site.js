/**
 * ═══════════════════════════════════════════════════════════════
 *  PERSONALIZE HERE — names & photo paths
 * ═══════════════════════════════════════════════════════════════
 *
 *  PHOTOS: put image files in  public/photos/
 *  Then set the paths below (start with /photos/...)
 *
 *  Example:
 *    public/photos/papa.jpg      →  '/photos/papa.jpg'
 *    public/photos/memory-01.jpg →  '/photos/memory-01.jpg'
 */

export const site = {
  /** Shown in title, nav, hero — e.g. "Papa", "Rajesh", "Dad" */
  papaName: 'Papa',

  /** Used in letters — e.g. "Dear Papa," or "Dear Rajesh," */
  papaLetterName: 'Papa',

  /** Footer line — e.g. "For the Greatest Dad Ever" */
  footerDedication: 'For the Greatest Dad Ever',

  /** Thank-you page sign-off — e.g. "your daughter", "Yashvi" */
  daughterSignOff: 'your Yashvi',

  /** Legacy counter — years of love */
  yearsOfLove: 20,

  photos: {
    /** Call Papa page — main photo of him */
    profile: '/photos/papa.jpeg',

    /**
     * Memory Wall (/gallery)
     * Add src for each photo. If file is missing, a placeholder shows.
     */
    gallery: [
      { src: '/photos/memory-01.jpeg', caption: 'My first hero.', rotate: -3 },
      { src: '/photos/memory-02.jpeg', caption: 'My safest place.', rotate: 2 },
      { src: '/photos/memory-03.jpeg', caption: 'My biggest supporter.', rotate: -1 },
      { src: '/photos/memory-04.jpeg', caption: 'My forever role model.', rotate: 3 },
      { src: '/photos/memory-05.jpg', caption: 'Unforgettable moments.', rotate: -2 },
      { src: '/photos/memory-06.jpeg', caption: 'Always together.', rotate: 1 },
    ],
  },
}

/** App branding — e.g. "Papa.exe" or "Rajesh.exe" */
export const appTitle = `${site.papaName}.exe`
