// Templates de critères - 4 templates principaux
// Cybersécurité, Anticorruption, Fournisseur, RSE

const CRITERES_TEMPLATES = {
    
    // ========== 1. RISQUE CYBER ==========
    'Risque cyber': {
        'Prestataires de services': [
            {
                nom: 'Politique de sécurité IT',
                poids: 30,
                commentaire: 'Existence et application d\'une politique de sécurité des systèmes d\'information',
                guide_notation: {
                    0: 'Aucune politique de sécurité formalisée',
                    1: 'Politique obsolète ou non appliquée efficacement',
                    2: 'Politique formalisée et communiquée aux équipes',
                    3: 'Politique à jour, auditée régulièrement, certifiée ISO 27001'
                },
                sous_criteres: [
                    {
                        nom: 'Documentation PSSI',
                        poids: 40,
                        commentaire: 'Politique de Sécurité des Systèmes d\'Information formalisée'
                    },
                    {
                        nom: 'Revue annuelle',
                        poids: 30,
                        commentaire: 'Mise à jour régulière de la politique'
                    },
                    {
                        nom: 'Communication interne',
                        poids: 30,
                        commentaire: 'Diffusion et formation des collaborateurs'
                    }
                ]
            },
            {
                nom: 'Certifications sécurité',
                poids: 25,
                commentaire: 'Certifications ISO 27001, SOC2, HDS ou équivalent',
                guide_notation: {
                    0: 'Aucune certification sécurité',
                    1: 'Démarche de certification en cours mais non aboutie',
                    2: 'Une certification sécurité à jour (ISO 27001 ou SOC2)',
                    3: 'Plusieurs certifications à jour + audits externes réguliers'
                },
                sous_criteres: [
                    {
                        nom: 'ISO 27001',
                        poids: 40,
                        commentaire: 'Certification management de la sécurité de l\'information'
                    },
                    {
                        nom: 'SOC2 Type II',
                        poids: 30,
                        commentaire: 'Rapport d\'audit sécurité pour services cloud'
                    },
                    {
                        nom: 'Autres certifications',
                        poids: 30,
                        commentaire: 'HDS (Hébergement Données de Santé), PCI-DSS, etc.'
                    }
                ]
            },
            {
                nom: 'Gestion des accès et authentification',
                poids: 20,
                commentaire: 'Contrôle des habilitations et mécanismes d\'authentification',
                guide_notation: {
                    0: 'Pas de contrôle d\'accès, comptes partagés courants',
                    1: 'Contrôle basique, authentification par mot de passe simple',
                    2: 'Authentification forte, gestion des droits par profil',
                    3: 'MFA généralisé + principe du moindre privilège + revue trimestrielle des droits'
                },
                sous_criteres: [
                    {
                        nom: 'Multi-Factor Authentication',
                        poids: 50,
                        commentaire: 'Authentification à facteurs multiples déployée'
                    },
                    {
                        nom: 'Gestion des droits',
                        poids: 50,
                        commentaire: 'Attribution selon le principe du moindre privilège'
                    }
                ]
            },
            {
                nom: 'Protection des données',
                poids: 15,
                commentaire: 'Chiffrement, sauvegarde et confidentialité des données',
                guide_notation: {
                    0: 'Données non protégées, absence de chiffrement',
                    1: 'Protection partielle, chiffrement basique de certaines données',
                    2: 'Chiffrement des données sensibles + sauvegardes régulières',
                    3: 'Chiffrement end-to-end + sauvegardes chiffrées + DLP (Data Loss Prevention)'
                },
                sous_criteres: [
                    {
                        nom: 'Chiffrement',
                        poids: 50,
                        commentaire: 'Chiffrement des données au repos et en transit'
                    },
                    {
                        nom: 'Sauvegardes',
                        poids: 50,
                        commentaire: 'Sauvegardes régulières et testées'
                    }
                ]
            },
            {
                nom: 'Plan de continuité et reprise d\'activité',
                poids: 10,
                commentaire: 'PCA/PRA en cas d\'incident de sécurité majeur',
                guide_notation: {
                    0: 'Aucun plan de continuité ou de reprise',
                    1: 'Plan théorique existant mais jamais testé',
                    2: 'Plan documenté et testé annuellement',
                    3: 'Plan robuste testé semestriellement avec RTO/RPO garantis contractuellement'
                },
                sous_criteres: [
                    {
                        nom: 'Tests réguliers',
                        poids: 50,
                        commentaire: 'Exercices de simulation d\'incident'
                    },
                    {
                        nom: 'Site de secours',
                        poids: 50,
                        commentaire: 'Infrastructure de backup opérationnelle'
                    }
                ]
            }
        ],
        
        'Fournisseurs': [
            {
                nom: 'Sécurité des infrastructures',
                poids: 35,
                commentaire: 'Protection des systèmes, réseaux et serveurs',
                guide_notation: {
                    0: 'Infrastructure non sécurisée, vulnérabilités critiques non corrigées',
                    1: 'Sécurité basique (antivirus, firewall), correctifs appliqués avec retard',
                    2: 'Sécurité standard (antivirus + firewall + correctifs réguliers)',
                    3: 'Sécurité renforcée (WAF, IDS/IPS, SOC, pentests réguliers)'
                }
            },
            {
                nom: 'Gestion des vulnérabilités',
                poids: 25,
                commentaire: 'Détection et correction des failles de sécurité',
                guide_notation: {
                    0: 'Pas de scan de vulnérabilités, failles non corrigées',
                    1: 'Scans ponctuels, correction lente des vulnérabilités',
                    2: 'Scans mensuels + correctifs des vulnérabilités critiques',
                    3: 'Scans hebdomadaires + patch management automatisé + pentests annuels'
                }
            },
            {
                nom: 'Sensibilisation à la sécurité',
                poids: 20,
                commentaire: 'Formation et culture sécurité des collaborateurs',
                guide_notation: {
                    0: 'Aucune formation à la sécurité',
                    1: 'Formation ponctuelle non obligatoire',
                    2: 'Formation annuelle obligatoire pour tous',
                    3: 'Formation continue + phishing tests + culture sécurité forte'
                }
            },
            {
                nom: 'Gestion des incidents de sécurité',
                poids: 20,
                commentaire: 'Détection, réponse et notification d\'incidents',
                guide_notation: {
                    0: 'Pas de processus, incidents non détectés ou non traités',
                    1: 'Détection manuelle, réponse ad hoc sans procédure',
                    2: 'Processus défini avec équipe dédiée',
                    3: 'SOC 24/7 + procédures documentées + notification CNIL/clients + forensic'
                }
            }
        ]
    },

    // ========== 2. RISQUE ANTICORRUPTION ==========
    'Risque anticorruption': {
        'Mandataires': [
            {
                nom: 'Éthique et intégrité',
                poids: 25,
                commentaire: 'Existence d\'un code d\'éthique et d\'une charte anticorruption',
                guide_notation: {
                    0: 'Aucun document, absence totale de politique anticorruption',
                    1: 'Documents existants mais non appliqués ou obsolètes',
                    2: 'Politique anticorruption formalisée et diffusée aux équipes',
                    3: 'Politique robuste avec formation régulière et contrôles effectifs'
                },
                sous_criteres: [
                    {
                        nom: 'Code d\'éthique formalisé',
                        poids: 40,
                        commentaire: 'Document écrit et signé par la direction'
                    },
                    {
                        nom: 'Formation anticorruption',
                        poids: 35,
                        commentaire: 'Programme de formation des collaborateurs'
                    },
                    {
                        nom: 'Procédures de contrôle',
                        poids: 25,
                        commentaire: 'Mécanismes de détection et prévention'
                    }
                ]
            },
            {
                nom: 'Vérification des bénéficiaires effectifs (UBO)',
                poids: 30,
                commentaire: 'Identification des Ultimate Beneficial Owners',
                guide_notation: {
                    0: 'Aucune information sur les bénéficiaires effectifs',
                    1: 'Information partielle ou non vérifiée',
                    2: 'UBO identifiés avec documents justificatifs',
                    3: 'UBO vérifiés via registre officiel + due diligence approfondie'
                },
                sous_criteres: [
                    {
                        nom: 'Documentation UBO',
                        poids: 50,
                        commentaire: 'Pièces justificatives des bénéficiaires effectifs'
                    },
                    {
                        nom: 'Mise à jour régulière',
                        poids: 50,
                        commentaire: 'Fréquence de vérification des UBO (min. annuelle)'
                    }
                ]
            },
            {
                nom: 'Risque géographique',
                poids: 20,
                commentaire: 'Analyse des pays d\'implantation selon l\'indice de corruption (CPI)',
                guide_notation: {
                    0: 'Présence significative dans pays CPI < 40 (corruption très élevée)',
                    1: 'Présence dans pays CPI 40-50 (corruption élevée)',
                    2: 'Présence dans pays CPI 50-70 (corruption modérée)',
                    3: 'Uniquement pays CPI > 70 (faible corruption)'
                },
                sous_criteres: [
                    {
                        nom: 'Score CPI des pays',
                        poids: 60,
                        commentaire: 'Corruption Perception Index de Transparency International'
                    },
                    {
                        nom: 'Mesures compensatoires',
                        poids: 40,
                        commentaire: 'Dispositifs renforcés si implantation en zone à risque'
                    }
                ]
            },
            {
                nom: 'Liens avec personnes politiquement exposées (PPE)',
                poids: 15,
                commentaire: 'Relations avec des agents publics ou PPE',
                guide_notation: {
                    0: 'PPE non identifiées ou relations non déclarées',
                    1: 'PPE identifiées mais absence de surveillance',
                    2: 'PPE déclarées avec monitoring basique',
                    3: 'PPE sous surveillance renforcée avec approval hiérarchique'
                },
                sous_criteres: [
                    {
                        nom: 'Identification PPE',
                        poids: 50,
                        commentaire: 'Screening systématique des dirigeants et associés'
                    },
                    {
                        nom: 'Gestion des conflits d\'intérêt',
                        poids: 50,
                        commentaire: 'Procédures si lien PPE détecté'
                    }
                ]
            },
            {
                nom: 'Antécédents judiciaires',
                poids: 10,
                commentaire: 'Vérification du casier judiciaire (société et dirigeants)',
                guide_notation: {
                    0: 'Condamnations pour corruption/fraude dans les 5 dernières années',
                    1: 'Poursuites en cours ou condamnations anciennes',
                    2: 'Aucune condamnation pénale mais litiges civils',
                    3: 'Casier vierge et bonne réputation vérifiée'
                }
            }
        ],
        
        'Professionnels de l\'immobilier': [
            {
                nom: 'Conformité LCB-FT',
                poids: 60,
                commentaire: 'Lutte Contre le Blanchiment et le Financement du Terrorisme',
                guide_notation: {
                    0: 'Non-conformité avérée, sanctions TRACFIN',
                    1: 'Conformité partielle avec lacunes identifiées',
                    2: 'Conformité satisfaisante, procédures en place',
                    3: 'Conformité exemplaire avec audits réguliers et certification'
                },
                sous_criteres: [
                    {
                        nom: 'Déclarations de soupçon',
                        poids: 30,
                        commentaire: 'Processus de déclaration TRACFIN opérationnel'
                    },
                    {
                        nom: 'KYC Client',
                        poids: 40,
                        commentaire: 'Know Your Customer - Connaissance approfondie du client'
                    },
                    {
                        nom: 'Conservation documents',
                        poids: 30,
                        commentaire: 'Archivage sécurisé des pièces justificatives (5 ans minimum)'
                    }
                ]
            },
            {
                nom: 'Transparence financière',
                poids: 40,
                commentaire: 'Clarté des flux financiers et origine des fonds',
                guide_notation: {
                    0: 'Opacité totale, schémas financiers suspects',
                    1: 'Transparence limitée, questions non résolues',
                    2: 'Transparence correcte avec justificatifs fournis',
                    3: 'Transparence totale, audit clean, traçabilité complète des flux'
                },
                sous_criteres: [
                    {
                        nom: 'Origine des fonds',
                        poids: 50,
                        commentaire: 'Justification de la provenance des capitaux'
                    },
                    {
                        nom: 'Circuit des paiements',
                        poids: 50,
                        commentaire: 'Traçabilité bancaire des transactions'
                    }
                ]
            }
        ],
        
        'Fournisseurs': [
            {
                nom: 'Politique anticorruption',
                poids: 40,
                commentaire: 'Engagement formel de l\'entreprise contre la corruption',
                guide_notation: {
                    0: 'Aucune politique anticorruption',
                    1: 'Politique générique non adaptée à l\'activité',
                    2: 'Politique anticorruption formalisée et communiquée',
                    3: 'Politique robuste avec formation régulière et contrôles effectifs'
                }
            },
            {
                nom: 'Transparence des bénéficiaires effectifs',
                poids: 30,
                commentaire: 'Identification et vérification des UBO',
                guide_notation: {
                    0: 'UBO non identifiés ou refus de communiquer',
                    1: 'Information partielle ou source douteuse',
                    2: 'UBO identifiés avec documents probants',
                    3: 'UBO vérifiés via registre officiel + screening PPE/sanctions'
                }
            },
            {
                nom: 'Cadeaux et invitations',
                poids: 20,
                commentaire: 'Politique encadrant les avantages commerciaux',
                guide_notation: {
                    0: 'Pas de limite ni de traçabilité, pratiques douteuses',
                    1: 'Limites floues, absence de contrôle effectif',
                    2: 'Politique claire avec seuils définis',
                    3: 'Politique stricte + déclaration obligatoire + approval hiérarchique'
                }
            },
            {
                nom: 'Conflits d\'intérêt',
                poids: 10,
                commentaire: 'Gestion des situations à risque de corruption',
                guide_notation: {
                    0: 'Aucune procédure de déclaration',
                    1: 'Déclaration simple non vérifiée',
                    2: 'Procédure avec validation hiérarchique',
                    3: 'Procédure stricte + comité éthique + traçabilité'
                }
            }
        ]
    },

    // ========== 3. RISQUE FOURNISSEUR ==========
    'Risque fournisseur': {
        'Fournisseurs': [
            {
                nom: 'Qualité des produits/services',
                poids: 30,
                commentaire: 'Conformité aux spécifications techniques et normes qualité',
                guide_notation: {
                    0: 'Non-conformités majeures récurrentes affectant l\'utilisation',
                    1: 'Non-conformités mineures fréquentes nécessitant des retouches',
                    2: 'Conformité satisfaisante avec incidents rares',
                    3: 'Conformité excellente + certifications qualité (ISO 9001)'
                },
                sous_criteres: [
                    {
                        nom: 'Taux de conformité',
                        poids: 50,
                        commentaire: 'Pourcentage de livraisons conformes aux specs'
                    },
                    {
                        nom: 'Certifications qualité',
                        poids: 50,
                        commentaire: 'ISO 9001, labels sectoriels à jour'
                    }
                ]
            },
            {
                nom: 'Respect des délais',
                poids: 25,
                commentaire: 'Ponctualité et fiabilité des livraisons',
                guide_notation: {
                    0: 'Retards systématiques supérieurs à 15 jours',
                    1: 'Retards fréquents de 7 à 15 jours',
                    2: 'Retards occasionnels inférieurs à 7 jours',
                    3: 'Livraisons toujours dans les délais convenus'
                },
                sous_criteres: [
                    {
                        nom: 'Taux de ponctualité',
                        poids: 70,
                        commentaire: 'Pourcentage de livraisons à la date convenue'
                    },
                    {
                        nom: 'Communication proactive',
                        poids: 30,
                        commentaire: 'Anticipation et alerte en cas de retard prévisible'
                    }
                ]
            },
            {
                nom: 'Solidité financière',
                poids: 20,
                commentaire: 'Santé financière et pérennité du fournisseur',
                guide_notation: {
                    0: 'Défaillance probable, procédure collective en cours',
                    1: 'Situation fragile avec alertes Banque de France',
                    2: 'Situation stable nécessitant une vigilance',
                    3: 'Situation saine avec croissance et notation financière A+'
                },
                sous_criteres: [
                    {
                        nom: 'Score Banque de France',
                        poids: 60,
                        commentaire: 'Cotation de crédit (cote 3++ ou mieux)'
                    },
                    {
                        nom: 'Ratios financiers',
                        poids: 40,
                        commentaire: 'Liquidité, endettement, rentabilité, fonds propres'
                    }
                ]
            },
            {
                nom: 'Capacité de production',
                poids: 15,
                commentaire: 'Moyens industriels et flexibilité',
                guide_notation: {
                    0: 'Capacité insuffisante, ruptures fréquentes de stock',
                    1: 'Capacité limite, délais extensibles si pic d\'activité',
                    2: 'Capacité adaptée avec réactivité correcte',
                    3: 'Sur-capacité permettant forte réactivité, multi-sites'
                },
                sous_criteres: [
                    {
                        nom: 'Taux d\'utilisation',
                        poids: 50,
                        commentaire: 'Pourcentage d\'utilisation de la capacité totale'
                    },
                    {
                        nom: 'Diversification sites',
                        poids: 50,
                        commentaire: 'Redondance géographique pour continuité'
                    }
                ]
            },
            {
                nom: 'Réactivité et support',
                poids: 10,
                commentaire: 'Qualité du service client et SAV',
                guide_notation: {
                    0: 'Injoignable, problèmes non résolus',
                    1: 'Réponse lente supérieure à 48h, support basique',
                    2: 'Réponse sous 24h, support correct',
                    3: 'Réponse immédiate, support proactif, account manager dédié'
                }
            }
        ],
        
        'Sous-traitants': [
            {
                nom: 'Respect du cahier des charges',
                poids: 35,
                commentaire: 'Conformité aux spécifications contractuelles',
                guide_notation: {
                    0: 'Non-conformités majeures impactant le livrable',
                    1: 'Écarts réguliers nécessitant des corrections',
                    2: 'Conformité satisfaisante dans l\'ensemble',
                    3: 'Conformité exemplaire avec suggestions d\'amélioration'
                }
            },
            {
                nom: 'Gestion de la sous-traitance en cascade',
                poids: 25,
                commentaire: 'Maîtrise des sous-traitants de rang 2',
                guide_notation: {
                    0: 'Sous-traitance non maîtrisée ou cachée',
                    1: 'Sous-traitance déclarée mais sans contrôle',
                    2: 'Validation préalable obligatoire + contrôle basique',
                    3: 'Due diligence complète + audits + responsabilité solidaire contractuelle'
                }
            },
            {
                nom: 'Assurances et garanties',
                poids: 20,
                commentaire: 'Couverture responsabilité civile et garanties contractuelles',
                guide_notation: {
                    0: 'Pas d\'assurance ou montants très insuffisants',
                    1: 'Assurance basique avec montants limites',
                    2: 'RC Pro adaptée + garantie décennale si applicable',
                    3: 'Couverture complète + caution bancaire + garanties financières'
                }
            },
            {
                nom: 'Niveau de dépendance',
                poids: 20,
                commentaire: 'Criticité et possibilité de substitution',
                guide_notation: {
                    0: 'Sous-traitant critique unique, irremplaçable à court terme',
                    1: 'Fort niveau de dépendance, changement très difficile',
                    2: 'Dépendance modérée, alternatives identifiées',
                    3: 'Multi-sourcing actif, substitution facile, market tests réguliers'
                }
            }
        ]
    },

    // ========== 4. RISQUE RSE / ESG ==========
    'Risque ESG (Environnemental, Social, Gouvernance)': {
        'Fournisseurs': [
            {
                nom: 'Performance environnementale',
                poids: 40,
                commentaire: 'Impact écologique et démarche de développement durable',
                guide_notation: {
                    0: 'Impact négatif avéré, non-conformité réglementaire environnementale',
                    1: 'Conformité minimale réglementaire, pas de démarche proactive',
                    2: 'Démarche environnementale engagée avec certifications (ISO 14001)',
                    3: 'Excellence environnementale, neutralité carbone, économie circulaire'
                },
                sous_criteres: [
                    {
                        nom: 'Certification ISO 14001',
                        poids: 40,
                        commentaire: 'Management environnemental certifié'
                    },
                    {
                        nom: 'Bilan carbone',
                        poids: 30,
                        commentaire: 'Mesure et réduction des émissions GES'
                    },
                    {
                        nom: 'Économie circulaire',
                        poids: 30,
                        commentaire: 'Recyclage, réutilisation, éco-conception'
                    }
                ]
            },
            {
                nom: 'Conditions de travail',
                poids: 30,
                commentaire: 'Respect des droits sociaux et bien-être des salariés',
                guide_notation: {
                    0: 'Violations avérées des droits fondamentaux (travail forcé/enfants)',
                    1: 'Conditions dégradées avec non-conformités sociales',
                    2: 'Respect des normes OIT et du droit du travail',
                    3: 'Conditions exemplaires, QVT, dialogue social, certifications sociales'
                },
                sous_criteres: [
                    {
                        nom: 'Respect normes OIT',
                        poids: 40,
                        commentaire: 'Organisation Internationale du Travail - conventions fondamentales'
                    },
                    {
                        nom: 'Qualité de vie au travail',
                        poids: 30,
                        commentaire: 'QVT, équilibre vie pro/perso, prévention RPS'
                    },
                    {
                        nom: 'Dialogue social',
                        poids: 30,
                        commentaire: 'Relations avec représentants du personnel'
                    }
                ]
            },
            {
                nom: 'Éthique des affaires et gouvernance',
                poids: 20,
                commentaire: 'Transparence, gouvernance et lutte contre la corruption',
                guide_notation: {
                    0: 'Pratiques douteuses, opacité de la gouvernance',
                    1: 'Gouvernance faible, manque de transparence',
                    2: 'Gouvernance correcte avec compliance de base',
                    3: 'Gouvernance exemplaire, transparence totale, certification B Corp'
                },
                sous_criteres: [
                    {
                        nom: 'Transparence financière',
                        poids: 50,
                        commentaire: 'Publication des comptes, traçabilité'
                    },
                    {
                        nom: 'Lutte anticorruption',
                        poids: 50,
                        commentaire: 'Politique et formation anticorruption'
                    }
                ]
            },
            {
                nom: 'Diversité et inclusion',
                poids: 10,
                commentaire: 'Égalité professionnelle et non-discrimination',
                guide_notation: {
                    0: 'Discriminations avérées ou plaintes en cours',
                    1: 'Pas de politique diversité & inclusion',
                    2: 'Politique D&I formalisée et suivie',
                    3: 'D&I intégrée dans la stratégie, indicateurs suivis, labels obtenus'
                },
                sous_criteres: [
                    {
                        nom: 'Égalité femmes-hommes',
                        poids: 50,
                        commentaire: 'Index égalité professionnelle, écarts salariaux'
                    },
                    {
                        nom: 'Handicap et diversité',
                        poids: 50,
                        commentaire: 'Taux d\'emploi de personnes handicapées, mixité'
                    }
                ]
            }
        ],
        
        'Sous-traitants': [
            {
                nom: 'Impact environnemental',
                poids: 40,
                commentaire: 'Gestion des déchets, pollution, consommation ressources',
                guide_notation: {
                    0: 'Impact négatif majeur, infractions environnementales',
                    1: 'Conformité minimale, aucune démarche proactive',
                    2: 'Démarche de réduction de l\'impact, tri des déchets',
                    3: 'Certification ISO 14001, bilan carbone, neutralité visée'
                }
            },
            {
                nom: 'Conditions de travail',
                poids: 35,
                commentaire: 'Sécurité, hygiène et droits des travailleurs',
                guide_notation: {
                    0: 'Accidents fréquents, conditions dangereuses ou illégales',
                    1: 'Conditions minimales, incidents réguliers',
                    2: 'Respect des normes sécurité et droit du travail',
                    3: 'Excellence en sécurité, certification OHSAS 18001 / ISO 45001'
                }
            },
            {
                nom: 'Pratiques éthiques',
                poids: 15,
                commentaire: 'Transparence et éthique dans les relations commerciales',
                guide_notation: {
                    0: 'Pratiques douteuses, opacité',
                    1: 'Éthique faible, manque de transparence',
                    2: 'Pratiques correctes et transparentes',
                    3: 'Éthique exemplaire, code de conduite, audits'
                }
            },
            {
                nom: 'Responsabilité de la chaîne d\'approvisionnement',
                poids: 10,
                commentaire: 'Vigilance sur les fournisseurs de rang 2+',
                guide_notation: {
                    0: 'Aucune visibilité ni contrôle de la chaîne',
                    1: 'Connaissance partielle sans contrôle',
                    2: 'Suivi des fournisseurs critiques',
                    3: 'Cartographie complète + audits fournisseurs + traçabilité'
                }
            }
        ],
        
        'Prestataires de services': [
            {
                nom: 'Démarche RSE globale',
                poids: 40,
                commentaire: 'Stratégie et engagement RSE de l\'entreprise',
                guide_notation: {
                    0: 'Aucune démarche RSE',
                    1: 'RSE émergente, actions ponctuelles non structurées',
                    2: 'Stratégie RSE formalisée avec objectifs',
                    3: 'RSE intégrée, rapport extra-financier, certification B Corp ou équivalent'
                }
            },
            {
                nom: 'Performance sociale',
                poids: 30,
                commentaire: 'Bien-être des collaborateurs et dialogue social',
                guide_notation: {
                    0: 'Climat social dégradé, turnover élevé > 30%',
                    1: 'Conditions basiques, turnover 20-30%',
                    2: 'Bonnes conditions, turnover 10-20%, QVT',
                    3: 'Excellent climat social, turnover < 10%, Great Place to Work'
                }
            },
            {
                nom: 'Performance environnementale',
                poids: 20,
                commentaire: 'Empreinte carbone et actions environnementales',
                guide_notation: {
                    0: 'Aucune action environnementale',
                    1: 'Actions ponctuelles sans mesure',
                    2: 'Bilan carbone réalisé + plan d\'action',
                    3: 'Neutralité carbone, énergies renouvelables, ISO 14001'
                }
            },
            {
                nom: 'Gouvernance et éthique',
                poids: 10,
                commentaire: 'Transparence, éthique, lutte anticorruption',
                guide_notation: {
                    0: 'Gouvernance opaque, pratiques douteuses',
                    1: 'Gouvernance basique sans contrôles',
                    2: 'Gouvernance correcte avec politique éthique',
                    3: 'Gouvernance exemplaire, comité éthique, transparence totale'
                }
            }
        ]
    }
};

// Export pour utilisation
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { CRITERES_TEMPLATES };
}
