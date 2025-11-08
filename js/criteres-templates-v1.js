// Templates de critères pré-configurés avec guides de notation

const CRITERES_TEMPLATES = {
    // Risque Anticorruption
    'Risque anticorruption': {
        'Mandataires': [
            {
                nom: 'Éthique et intégrité',
                poids: 25,
                commentaire: 'Existence d\'un code d\'éthique et d\'une charte anticorruption',
                guide_notation: {
                    0: 'Aucun document, absence totale de politique anticorruption',
                    1: 'Documents existants mais non appliqués ou obsolètes',
                    2: 'Politique anticorruption formalisée et diffusée',
                    3: 'Politique robuste, formation régulière, contrôles effectifs'
                },
                sous_criteres: [
                    {
                        nom: 'Code d\'éthique formalisé',
                        poids: 40,
                        commentaire: 'Document écrit, signé par la direction',
                        guide_notation: {
                            0: 'Absence de code',
                            1: 'Code générique non adapté',
                            2: 'Code formalisé mais peu diffusé',
                            3: 'Code personnalisé, diffusé et signé'
                        }
                    },
                    {
                        nom: 'Formation anticorruption',
                        poids: 35,
                        commentaire: 'Programme de formation des collaborateurs',
                        guide_notation: {
                            0: 'Aucune formation',
                            1: 'Formation ponctuelle non suivie',
                            2: 'Formation annuelle en place',
                            3: 'Formation régulière avec tests de compréhension'
                        }
                    },
                    {
                        nom: 'Procédures de contrôle',
                        poids: 25,
                        commentaire: 'Mécanismes de détection et prévention',
                        guide_notation: {
                            0: 'Aucun contrôle',
                            1: 'Contrôles sporadiques',
                            2: 'Contrôles réguliers documentés',
                            3: 'Système de contrôle continu et auditable'
                        }
                    }
                ]
            },
            {
                nom: 'Vérification bénéficiaires effectifs',
                poids: 30,
                commentaire: 'Identification des Ultimate Beneficial Owners (UBO)',
                guide_notation: {
                    0: 'Aucune information sur les UBO',
                    1: 'Information partielle ou non vérifiée',
                    2: 'UBO identifiés avec documents justificatifs',
                    3: 'UBO vérifiés via registre officiel + due diligence approfondie'
                },
                sous_criteres: [
                    {
                        nom: 'Documentation UBO',
                        poids: 50,
                        commentaire: 'Pièces justificatives des bénéficiaires',
                        guide_notation: {
                            0: 'Aucun document',
                            1: 'Déclaration non vérifiée',
                            2: 'Documents fournis (RCS, statuts)',
                            3: 'Vérification croisée registre + KYC approfondi'
                        }
                    },
                    {
                        nom: 'Mise à jour régulière',
                        poids: 50,
                        commentaire: 'Fréquence de vérification des UBO',
                        guide_notation: {
                            0: 'Jamais mis à jour',
                            1: 'Mise à jour sur demande uniquement',
                            2: 'Vérification annuelle',
                            3: 'Vérification semestrielle + alerte changements'
                        }
                    }
                ]
            },
            {
                nom: 'Présence dans pays à risque',
                poids: 20,
                commentaire: 'Analyse géographique selon index Transparency International',
                guide_notation: {
                    0: 'Présence significative dans pays CPI < 40 (risque très élevé)',
                    1: 'Présence dans pays CPI 40-50 (risque élevé)',
                    2: 'Présence dans pays CPI 50-70 (risque modéré)',
                    3: 'Uniquement pays CPI > 70 (faible risque)'
                },
                sous_criteres: [
                    {
                        nom: 'Score CPI pays d\'implantation',
                        poids: 60,
                        commentaire: 'Corruption Perception Index (0-100)',
                        guide_notation: {
                            0: 'CPI < 40 (corruption systémique)',
                            1: 'CPI 40-50 (corruption élevée)',
                            2: 'CPI 50-70 (corruption modérée)',
                            3: 'CPI > 70 (faible corruption)'
                        }
                    },
                    {
                        nom: 'Mesures compensatoires',
                        poids: 40,
                        commentaire: 'Dispositifs renforcés si zone à risque',
                        guide_notation: {
                            0: 'Aucune mesure spécifique',
                            1: 'Mesures minimales insuffisantes',
                            2: 'Plan de vigilance adapté',
                            3: 'Due diligence renforcée + audits fréquents'
                        }
                    }
                ]
            },
            {
                nom: 'Liens avec agents publics',
                poids: 15,
                commentaire: 'Relations avec des Personnes Politiquement Exposées (PPE)',
                guide_notation: {
                    0: 'PPE non identifiées ou relations non déclarées',
                    1: 'PPE identifiées mais pas de surveillance',
                    2: 'PPE déclarées avec monitoring basique',
                    3: 'PPE sous surveillance renforcée, approval hiérarchique'
                },
                sous_criteres: [
                    {
                        nom: 'Identification PPE',
                        poids: 50,
                        commentaire: 'Screening systématique des dirigeants/associés',
                        guide_notation: {
                            0: 'Aucun screening',
                            1: 'Vérification manuelle ponctuelle',
                            2: 'Base de données PPE consultée',
                            3: 'Screening automatisé + mise à jour continue'
                        }
                    },
                    {
                        nom: 'Gestion des conflits d\'intérêt',
                        poids: 50,
                        commentaire: 'Procédures si lien avec PPE détecté',
                        guide_notation: {
                            0: 'Pas de procédure',
                            1: 'Déclaration simple',
                            2: 'Validation hiérarchique requise',
                            3: 'Approval comité éthique + surveillance renforcée'
                        }
                    }
                ]
            },
            {
                nom: 'Antécédents judiciaires',
                poids: 10,
                commentaire: 'Vérification casier judiciaire société et dirigeants',
                guide_notation: {
                    0: 'Condamnations pour corruption/fraude dans les 5 ans',
                    1: 'Poursuites en cours ou condamnations anciennes',
                    2: 'Aucune condamnation mais litiges civils',
                    3: 'Casier vierge, bonne réputation vérifiée'
                },
                sous_criteres: [
                    {
                        nom: 'Vérification registre pénal',
                        poids: 70,
                        commentaire: 'Extrait casier judiciaire personne morale',
                        guide_notation: {
                            0: 'Condamnation corruption/blanchiment récente',
                            1: 'Condamnation autre nature < 5 ans',
                            2: 'Condamnation ancienne > 5 ans',
                            3: 'Casier vierge'
                        }
                    },
                    {
                        nom: 'Screening dirigeants',
                        poids: 30,
                        commentaire: 'Vérification background des représentants légaux',
                        guide_notation: {
                            0: 'Dirigeant avec antécédent grave',
                            1: 'Dirigeant avec antécédent mineur',
                            2: 'Pas d\'antécédent mais manque d\'info',
                            3: 'Background vérifié et clean'
                        }
                    }
                ]
            }
        ],
        
        'Professionnels de l\'immobilier': [
            {
                nom: 'Conformité LCB-FT',
                poids: 35,
                commentaire: 'Lutte Contre le Blanchiment et Financement du Terrorisme',
                guide_notation: {
                    0: 'Non-conformité avérée, sanctions TRACFIN',
                    1: 'Conformité partielle, lacunes identifiées',
                    2: 'Conformité satisfaisante, procédures en place',
                    3: 'Conformité exemplaire, audits réguliers, certification'
                },
                sous_criteres: [
                    {
                        nom: 'Déclaration de soupçon TRACFIN',
                        poids: 30,
                        commentaire: 'Processus de déclaration opérationnel',
                        guide_notation: {
                            0: 'Processus inexistant',
                            1: 'Processus défini mais jamais utilisé',
                            2: 'Déclarations effectuées si nécessaire',
                            3: 'Process robuste + formation + traçabilité'
                        }
                    },
                    {
                        nom: 'KYC Client',
                        poids: 40,
                        commentaire: 'Know Your Customer - Connaissance client',
                        guide_notation: {
                            0: 'Pas de KYC',
                            1: 'KYC minimal non systématique',
                            2: 'KYC systématique documenté',
                            3: 'KYC renforcé + screening PPE/sanctions'
                        }
                    },
                    {
                        nom: 'Conservation documents',
                        poids: 30,
                        commentaire: 'Archivage pièces justificatives (5 ans minimum)',
                        guide_notation: {
                            0: 'Pas d\'archivage',
                            1: 'Archivage partiel non sécurisé',
                            2: 'Archivage conforme 5 ans',
                            3: 'Archivage sécurisé + accès tracé'
                        }
                    }
                ]
            },
            {
                nom: 'Transparence financière',
                poids: 25,
                commentaire: 'Clarté des flux financiers et origine des fonds',
                guide_notation: {
                    0: 'Opacité totale, schémas suspects',
                    1: 'Transparence limitée, questions non résolues',
                    2: 'Transparence correcte, justificatifs fournis',
                    3: 'Transparence totale, audit clean, traçabilité complète'
                },
                sous_criteres: [
                    {
                        nom: 'Origine des fonds',
                        poids: 50,
                        commentaire: 'Justification de la provenance des capitaux',
                        guide_notation: {
                            0: 'Origine inconnue ou suspecte',
                            1: 'Origine déclarée non vérifiée',
                            2: 'Origine documentée (bulletins salaire, avis impôts)',
                            3: 'Origine vérifiée + cohérence patrimoniale'
                        }
                    },
                    {
                        nom: 'Circuit des paiements',
                        poids: 50,
                        commentaire: 'Traçabilité des transactions',
                        guide_notation: {
                            0: 'Espèces majoritaires, circuit opaque',
                            1: 'Mix espèces/virements sans traçabilité',
                            2: 'Virements bancaires tracés',
                            3: 'Virements uniquement + justificatifs systématiques'
                        }
                    }
                ]
            }
        ]
    },
    
    // Risque Cyber
    'Risque cyber': {
        'Prestataires de services': [
            {
                nom: 'Politique de sécurité IT',
                poids: 30,
                commentaire: 'Existence et application d\'une politique de sécurité',
                guide_notation: {
                    0: 'Aucune politique de sécurité',
                    1: 'Politique obsolète ou non appliquée',
                    2: 'Politique formalisée et communiquée',
                    3: 'Politique à jour, auditée, certifiée (ISO 27001)'
                },
                sous_criteres: [
                    {
                        nom: 'Documentation PSSI',
                        poids: 40,
                        commentaire: 'Politique de Sécurité des Systèmes d\'Information',
                        guide_notation: {
                            0: 'Pas de PSSI',
                            1: 'PSSI générique non adaptée',
                            2: 'PSSI formalisée et diffusée',
                            3: 'PSSI détaillée + procédures + révision annuelle'
                        }
                    },
                    {
                        nom: 'Classification des données',
                        poids: 35,
                        commentaire: 'Typologie des données (publiques, confidentielles, sensibles)',
                        guide_notation: {
                            0: 'Aucune classification',
                            1: 'Classification basique non appliquée',
                            2: 'Classification définie et appliquée',
                            3: 'Classification fine + contrôles d\'accès adaptés'
                        }
                    },
                    {
                        nom: 'Sensibilisation collaborateurs',
                        poids: 25,
                        commentaire: 'Formation sécurité des employés',
                        guide_notation: {
                            0: 'Aucune sensibilisation',
                            1: 'Formation initiale uniquement',
                            2: 'Formation annuelle obligatoire',
                            3: 'Formation continue + tests phishing + e-learning'
                        }
                    }
                ]
            },
            {
                nom: 'Certifications sécurité',
                poids: 25,
                commentaire: 'Labels et certifications reconnues',
                guide_notation: {
                    0: 'Aucune certification',
                    1: 'Démarche de certification en cours',
                    2: 'Une certification (ISO 27001 ou SOC2)',
                    3: 'Plusieurs certifications à jour (ISO 27001 + SOC2 + autres)'
                },
                sous_criteres: [
                    {
                        nom: 'ISO 27001',
                        poids: 50,
                        commentaire: 'Certification système management sécurité',
                        guide_notation: {
                            0: 'Pas de certification',
                            1: 'Audit de pré-certification',
                            2: 'Certification obtenue < 3 ans',
                            3: 'Certification à jour + audits surveillance OK'
                        }
                    },
                    {
                        nom: 'SOC 2 Type II',
                        poids: 50,
                        commentaire: 'Rapport d\'audit contrôles internes',
                        guide_notation: {
                            0: 'Pas de SOC',
                            1: 'SOC 1 ou Type I uniquement',
                            2: 'SOC 2 Type II < 1 an',
                            3: 'SOC 2 Type II à jour + aucune réserve'
                        }
                    }
                ]
            },
            {
                nom: 'Gestion des accès',
                poids: 20,
                commentaire: 'Contrôle des habilitations et authentification',
                guide_notation: {
                    0: 'Accès non contrôlés, mots de passe faibles',
                    1: 'Contrôles basiques, politique MDP insuffisante',
                    2: 'Gestion des accès formalisée, MDP robustes',
                    3: 'MFA obligatoire + revue accès trimestrielle + PAM'
                },
                sous_criteres: [
                    {
                        nom: 'Authentification forte (MFA)',
                        poids: 40,
                        commentaire: 'Multi-Factor Authentication',
                        guide_notation: {
                            0: 'MFA inexistant',
                            1: 'MFA optionnel',
                            2: 'MFA obligatoire pour admins',
                            3: 'MFA obligatoire pour tous + biométrie/token'
                        }
                    },
                    {
                        nom: 'Revue des habilitations',
                        poids: 35,
                        commentaire: 'Contrôle périodique des droits d\'accès',
                        guide_notation: {
                            0: 'Jamais de revue',
                            1: 'Revue annuelle partielle',
                            2: 'Revue semestrielle complète',
                            3: 'Revue trimestrielle + révocation auto départ'
                        }
                    },
                    {
                        nom: 'Gestion comptes privilégiés',
                        poids: 25,
                        commentaire: 'Privileged Access Management (PAM)',
                        guide_notation: {
                            0: 'Comptes admin non contrôlés',
                            1: 'Liste comptes admin tenue',
                            2: 'PAM basique (coffre-fort MDP)',
                            3: 'Solution PAM complète + session recording'
                        }
                    }
                ]
            },
            {
                nom: 'Chiffrement des données',
                poids: 15,
                commentaire: 'Protection cryptographique des données sensibles',
                guide_notation: {
                    0: 'Aucun chiffrement',
                    1: 'Chiffrement partiel ou algorithmes faibles',
                    2: 'Chiffrement au repos et en transit',
                    3: 'Chiffrement robuste (AES256) + gestion clés (HSM/KMS)'
                },
                sous_criteres: [
                    {
                        nom: 'Chiffrement au repos',
                        poids: 50,
                        commentaire: 'Données stockées chiffrées',
                        guide_notation: {
                            0: 'Données en clair',
                            1: 'Chiffrement partiel',
                            2: 'Chiffrement complet (AES128)',
                            3: 'Chiffrement robuste (AES256) + clés séparées'
                        }
                    },
                    {
                        nom: 'Chiffrement en transit',
                        poids: 50,
                        commentaire: 'Communications sécurisées (TLS)',
                        guide_notation: {
                            0: 'HTTP non sécurisé',
                            1: 'HTTPS avec TLS 1.0/1.1',
                            2: 'TLS 1.2 minimum',
                            3: 'TLS 1.3 + certificats valides + HSTS'
                        }
                    }
                ]
            },
            {
                nom: 'Plan de continuité IT',
                poids: 10,
                commentaire: 'Disaster Recovery Plan (DRP) et Plan de Reprise d\'Activité (PRA)',
                guide_notation: {
                    0: 'Aucun plan',
                    1: 'Plan existant non testé',
                    2: 'Plan testé annuellement',
                    3: 'Plan testé semestriellement + RTO/RPO < 4h + backup externalisées'
                },
                sous_criteres: [
                    {
                        nom: 'Sauvegardes',
                        poids: 60,
                        commentaire: 'Backup réguliers et testés',
                        guide_notation: {
                            0: 'Pas de backup',
                            1: 'Backup non testés ou irréguliers',
                            2: 'Backup quotidiens + tests mensuels',
                            3: 'Backup incrémentiels + tests hebdo + off-site'
                        }
                    },
                    {
                        nom: 'Tests PRA',
                        poids: 40,
                        commentaire: 'Exercices de simulation',
                        guide_notation: {
                            0: 'Jamais testé',
                            1: 'Test > 2 ans',
                            2: 'Test annuel',
                            3: 'Tests semestriels + scénarios variés'
                        }
                    }
                ]
            }
        ]
    },
    
    // Risque Fournisseur
    'Risque fournisseur': {
        'Fournisseurs': [
            {
                nom: 'Qualité des produits/services',
                poids: 30,
                commentaire: 'Conformité aux spécifications et normes',
                guide_notation: {
                    0: 'Non-conformités majeures récurrentes',
                    1: 'Non-conformités mineures fréquentes',
                    2: 'Conformité satisfaisante, incidents rares',
                    3: 'Conformité excellente + certifications qualité'
                },
                sous_criteres: [
                    {
                        nom: 'Taux de conformité',
                        poids: 50,
                        commentaire: '% de livraisons conformes',
                        guide_notation: {
                            0: '< 80% conforme',
                            1: '80-90% conforme',
                            2: '90-95% conforme',
                            3: '> 95% conforme'
                        }
                    },
                    {
                        nom: 'Certifications',
                        poids: 50,
                        commentaire: 'ISO 9001, labels sectoriels',
                        guide_notation: {
                            0: 'Aucune certification',
                            1: 'Démarche en cours',
                            2: 'Une certification',
                            3: 'Plusieurs certifications à jour'
                        }
                    }
                ]
            },
            {
                nom: 'Respect des délais',
                poids: 25,
                commentaire: 'Ponctualité des livraisons',
                guide_notation: {
                    0: 'Retards systématiques > 15 jours',
                    1: 'Retards fréquents 7-15 jours',
                    2: 'Retards occasionnels < 7 jours',
                    3: 'Livraisons toujours dans les délais'
                },
                sous_criteres: [
                    {
                        nom: 'Taux de ponctualité',
                        poids: 70,
                        commentaire: '% livraisons à J convenu',
                        guide_notation: {
                            0: '< 70% à temps',
                            1: '70-85% à temps',
                            2: '85-95% à temps',
                            3: '> 95% à temps'
                        }
                    },
                    {
                        nom: 'Communication proactive',
                        poids: 30,
                        commentaire: 'Anticipation et alerte en cas de retard',
                        guide_notation: {
                            0: 'Aucune communication',
                            1: 'Information a posteriori',
                            2: 'Alerte J-1 ou J-2',
                            3: 'Alerte précoce + plan action'
                        }
                    }
                ]
            },
            {
                nom: 'Solidité financière',
                poids: 20,
                commentaire: 'Santé financière et pérennité',
                guide_notation: {
                    0: 'Défaillance probable, procédure collective',
                    1: 'Situation fragile, alertes Banque de France',
                    2: 'Situation stable mais vigilance',
                    3: 'Situation saine, croissance, notation A+'
                },
                sous_criteres: [
                    {
                        nom: 'Score Banque de France',
                        poids: 60,
                        commentaire: 'Cotation de crédit',
                        guide_notation: {
                            0: 'Cote >= 6 (risque élevé)',
                            1: 'Cote 4-5 (risque moyen)',
                            2: 'Cote 3 (capacité satisfaisante)',
                            3: 'Cote 3++ ou mieux (capacité forte)'
                        }
                    },
                    {
                        nom: 'Ratios financiers',
                        poids: 40,
                        commentaire: 'Liquidité, endettement, rentabilité',
                        guide_notation: {
                            0: 'Ratios alarmants (fonds propres négatifs)',
                            1: 'Ratios préoccupants (endettement élevé)',
                            2: 'Ratios corrects',
                            3: 'Ratios excellents + croissance CA'
                        }
                    }
                ]
            },
            {
                nom: 'Capacité de production',
                poids: 15,
                commentaire: 'Moyens et flexibilité',
                guide_notation: {
                    0: 'Capacité insuffisante, ruptures fréquentes',
                    1: 'Capacité limite, délais extensibles',
                    2: 'Capacité adaptée, réactivité correcte',
                    3: 'Sur-capacité, très réactif, multi-sites'
                },
                sous_criteres: [
                    {
                        nom: 'Taux d\'utilisation',
                        poids: 50,
                        commentaire: '% utilisation capacité de production',
                        guide_notation: {
                            0: '> 95% (risque rupture)',
                            1: '85-95% (peu de marge)',
                            2: '70-85% (marge correcte)',
                            3: '< 70% (forte flexibilité)'
                        }
                    },
                    {
                        nom: 'Diversification sites',
                        poids: 50,
                        commentaire: 'Redondance géographique',
                        guide_notation: {
                            0: 'Site unique sans backup',
                            1: 'Site principal + stockage déporté',
                            2: 'Deux sites de production',
                            3: 'Multi-sites + continuité garantie'
                        }
                    }
                ]
            },
            {
                nom: 'Réactivité et support',
                poids: 10,
                commentaire: 'Qualité du service client',
                guide_notation: {
                    0: 'Injoignable, problèmes non résolus',
                    1: 'Réponse lente > 48h, support basique',
                    2: 'Réponse < 24h, support correct',
                    3: 'Réponse immédiate, support proactif, account manager dédié'
                },
                sous_criteres: [
                    {
                        nom: 'Délai de réponse',
                        poids: 50,
                        commentaire: 'Temps de première réponse',
                        guide_notation: {
                            0: '> 48h',
                            1: '24-48h',
                            2: '4-24h',
                            3: '< 4h ou immédiat'
                        }
                    },
                    {
                        nom: 'Taux de résolution',
                        poids: 50,
                        commentaire: '% problèmes résolus',
                        guide_notation: {
                            0: '< 70% résolus',
                            1: '70-85% résolus',
                            2: '85-95% résolus',
                            3: '> 95% résolus + suivi proactif'
                        }
                    }
                ]
            }
        ]
    }
};

// Export pour utilisation
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CRITERES_TEMPLATES };
}
