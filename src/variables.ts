import type { BaseÉpingleFavoris } from "./favoris.ts";

export type CatégorieBaseVariable =
  | "numérique"
  | "horoDatage"
  | "intervaleTemps"
  | "chaîne"
  | "chaîneNonTraductible"
  | "booléen"
  | "géojson"
  | "vidéo"
  | "audio"
  | "image"
  | "fichier";

export type CatégorieVariable =
  | {
      type: "simple";
      catégorie: CatégorieBaseVariable;
    }
  | {
      type: "liste";
      catégorie: CatégorieBaseVariable;
    };

// Types épingles

export type ÉpingleVariable = {
  type: "variables";
  épingle: ContenuÉpingleVariable;
};

export type ContenuÉpingleVariable = BaseÉpingleFavoris;
