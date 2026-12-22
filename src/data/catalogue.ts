import type {
  CollectionItem,
  HomeHeelCard,
  JournalHeelTypeCard,
  LookbookItem,
  ProductItem,
  RelatedStoryCard,
} from './types';

export const IMAGES = {
  heroRedline:
    'https://lh3.googleusercontent.com/aida/ALJJyrCT2pm8Fq6ApinyBcFwf7sTGm8o3jvBrlYDkoLDsVY59noV6wEYApjVU6FA5uniJJxUNWhCQFomOZHeG7LCGJsK8KPfwwCzj_jUM-tgfoMWN9LZMi1j6eETcfvND3IZeyyO4-5W_vks9OhGQKrQMvUf4s9q7nnqKHxWRuZVGzC6gf3xH_dBwrQjMp79L5Xr8UzxoZt9aP7UmaTpXcAlMDDv8Wjn24lWrwPAzt0aNvXZ4_FBCcnEbYM81HliTWl7',
  look01Main:
    'https://lh3.googleusercontent.com/aida/ALJJyrDKM_-XAru9eqpFEUlPB19Ca6sFJiVWVHADSR5OVSGRmDIgeDSlgaktsp__zWkUHjQ6c6dqHBpEk1ksl6utjDgbHQUIJoXdONGT-4bL5h7jJYp6UgT2mEmk8AEPNQ6UdQht9U026rdPSJZ0g-3eys7VuoQrP9A0z6zssHuZAeYi3S_jTSCaTx0ivnrh8pfiv59GwAj6UJOpmgm5cm44FHdrbD7ATIphy6FX-H0POBmJQX7HCiGo2yyT8qmTenfrPZw',
  look01Closeup:
    'https://lh3.googleusercontent.com/aida/ALJJyrBWZe0Ow9md8edKTIPNB7utye9hSl1itr4L2D-zBtwRo8Vaadu6AIXydplTCgnkLZ_mCcuiF0R8qg8tfIqC_xeN9dog-dHEndj_yyyz4yGdmHiYCq7eVyQPX4hFe3J-wm-WLAhQfKu12lTGsmxkWpx4tril9Sn9AwlVAQNkcNwOpbXO2IZjfeZTN_GYaQ644MhQIZspH-6y92q_8C-iIWf1HehaHQllG5O8RxBYbw7ww_RyjB_6tBJfYqCuD30',
  look02Main:
    'https://lh3.googleusercontent.com/aida/ALJJyrA2IxgLYJ9ad_fJPcpBxyM17hd_n5ObcVqquCmZXe53m0hcHx0gHCvMXhifAxLi_4jye85Wj8UCwny-AOo4k9eq8Uipu0Un0nYT9pSu1_pAWyQqP16kN7fSlZjiEgvQapFPMe3MegXw-mHrpQ4g_oCwUcoYXKhWtpHSbhKsqZOZHXqJ_nh8E27kAJ2DmKFUEW3hq0psm7OGB9E2DNdDnAyFmuMidkZhvrpfsN2Wgj7_TvoccrpepFDjlT2jcYNj2wyM',
  look02Closeup:
    'https://lh3.googleusercontent.com/aida/ALJJyrDnmeq7PtGdpzvKPtOgH2zvkyWV3kjSH-L884z4fdsSd38PGulglrNFu551VqvtwN5xnujBxGnQ3-fohHkjXzrh_49K-3-F3C754u7SzhWoAufFM96WiQlm_rDwManfcUTciRJQNs1so7omST3J3b7nnESvCuh5pPNYWMUDlYB7EpGmRH53fPvg23jM1kY-P1r9J3SG_8tqt3JR4YW2CqW88sJZH6yEXXffXTFqBIGrRdkTCyEPC-3WMLi3HMY',
  look03Main:
    'https://lh3.googleusercontent.com/aida/ALJJyrCQLxKtRVLHhAxl9aEYt5QzfTsyr4o0RIUtRVZPF2d7oOyRWP7PdKSxUpyNCDqMb1g_HT29hEAaFyFHpbfDl-MG98L1p2M7CqS2UMuLlM4eakk9ROIPkXti6g3ePD1VjlncUM8i1xk131cVCWJK09LpTPrC0pSrlPo1oN66UBtkAvc0bQHQUEfIkLv8s6eD5j73YdHzvsXTo_jh0jkM7uB6oGxJs4n8w_HdMnRCTvhCGNhjF3OAIQUDwclr3hZy',
  look03Closeup:
    'https://lh3.googleusercontent.com/aida/ALJJyrATYVgpsTw2qk0gL2I_SpuE_D_0hQGaTkGSDE-RBWCUCReS6fW4YET2B3VccswRn0eDIcdqPJzKn4_b3ETVAzqdosStdGsc9kkj3xYhPf5Fhwlwz6myNgMkLQJOpn8oyGKGzzxWHXO4bSLLm3QEiq4KsUNDMhsnpYqVQfctmHli30_MAp7oWJrgrycEF38h7Ehl2z9-60mFv9ieNwt4EgCWsQfrxzbp1b0UbpLW-1w_E-TVQUyX5zInlltEH1Q',
  look04Main:
    'https://lh3.googleusercontent.com/aida/ALJJyrD3svXHX97-qk_Uunuz6KIJG23OJ0nci-mbxQQF-P5hbZtQTjTVXh_6fTEwq1fe79rDcwQYQxgl8K7lrRHtbYuQA1ak7qtFCFfNGqNXFsO-02YfvDQhOXCrRMZwPtJ7Vtuxa1mawIbR_SPjcnUFguLNkj-axLUxF-haS2chI-7vWx7dKnQ_pjah6wcVWlL6BqvAYaumYuGphcWA51BFDlRWrELccwoU1jsKdIVGgrKy16F4MIKFOjERgeq72tva',
  look04Closeup:
    'https://lh3.googleusercontent.com/aida/ALJJyrBdgSK_fib3t2Jr0VF7dsPMMUozlupCgqgaqJLgeG0zNxhAbztmLfVAu8-AbdOE_ZTc-e4PXwnYT0nc72bCDDgQ3j8sz0rSKnQOKwz8nxrVyOYe4FbCfZxaxl-eEf3IrTt1yxel4LR7-b9bY55qD4zzPa_Bek1iYbuGu_d3AOz6LsY58CrOaDtjhOzztT1LF9EJHINoO29Wzjgz7_p6HPpSFd0jLo-5BUymV0HHrO1qUagjmwmP2mbC6Clyofw',
  detailRedSole:
    'https://lh3.googleusercontent.com/aida/ALJJyrCXldJ6h0MeeZMoS5yWwptDgyKjqFVF8z_SA4WTpQY985KD-j06xPQ0a-lenfHnFRA2O14pwYTlATFkU4ivEUdc10tgvGUvGuWV0dcYvOkG42RCSPntGNSzSML2wZ-Jw-josc3t8gaOZe5bZvv6k5HAM_UWu2Ej_2_a87DG6w3RnR2hNYPkM2qSRyCRuIibIdPsSgmN_fJCzkg1ilGODSk0BHYCT-yJ3WSeIJPtzPJEU0OHXAUExHp1Xw',
  heelStiletto:
    'https://lh3.googleusercontent.com/aida/ALJJyrAJctmIzY_s9auHEFWeqGODu8w83XXukyN6Hko8m6qFXepn9u3m6PdzlwA4YNO2xM4caae4WscjYNtH5r4be-MdmT4j80gGhqxaUjV2oLQkAl9LFDN4j4d8aQC5YraJoOnSDy9azQXEpH9v_GRCMvYy-2NiVSx6GH7PsDGlO8LGP41pco0h4SP8U1Th3Nq3RCVD6t-Mm1oy8ctxeAFS43o1Djpl8-Ex636_Kdd2zRGqie7tqSRwBQ',
  heelBlock:
    'https://lh3.googleusercontent.com/aida/ALJJyrBVy2kJbh2-BhMH734mmYVKYay800mVPbfVIkcATk6N1eoMloVIbYYehZVlqekVF1n2U5ka_9U8BXekQU3HSmoEuYDh3KeMSw2fWiXoMmNVpy6fQIlPjJDjrflilkRIdjMZTWfHrcvVyJR_P0s3haeHK5az6MJ5hxJE88LHTxw3SVaTS0DAF3CMzTvlwkPXftHSVZh1V36lr_lxmmID_qmgf1oI0Al8f7DLHh_LBU6hL0nKEQ',
  heelKitten:
    'https://lh3.googleusercontent.com/aida/ALJJyrBnVFpDkayIRgN1yCckfN1vOBA8e4Rf7-7ac1JPKhmMJBbsZb57eNjW8Xjsi-KmjMHJEFhxAq1FvtbF1QQxNZmaBQHq4VlQWw0IqfLh0SW7U71ouqx42kfX_35SKa87ckhsjyCV42SYoLcYMXSNwWL_sHcFaA1s53Hf3qFjnVHJKNp1LwrBTP2ALyjZioU5cjDiNgDvNGy4cerGg1-GlvD17L6ecHHAdgTzZwAN1vdhlklFWA',
  heelPlatform:
    'https://lh3.googleusercontent.com/aida/ALJJyrBEOMmV9k_YUwc3mDjplpF95pOW9B2NckOY7HjDiD0IK_HaPClDc5EWpxSJv-pSAosZf9eiNI4bt963ouNB5BG3eQycLqepf4z2_aYOFmh-VW-P2C4xp92AexY9cokpBPPDeZL5MtOiG7G6KI0ll4kfMrZHvtC1eyGoCzl7PssPJ5HfeahOtEu-0XJF5VNLTL0-6paS37c_I74EiFrwJdLKikaHTQmPCG1Fv3WjvlW8T9DWFAe_',
  heelSlingback:
    'https://lh3.googleusercontent.com/aida/ALJJyrDCW8K_3x0HQY1IELKTWHIY4lMFGjG-93BHYYOc6Ari1LzMVPWgWmH0GuRxgHJPhDUhQwGomv7K4-BhaNAUXnLtS-Hep1hk6mqSf-EI63u2tEX2GqBwfZwFTuGg-riILt6fQa2JQSgZWuwpnH02EKfsaiFeYtDQeOD7rPZDmMXtVywMSqSaxItEQqMqWPyVXdw8ezbdlYsm9Pa3vEAOslg3TxlR8H82KQy1UXKtJWwPg5ql46_6N7ir',
  heelMaryjaneBlack:
    'https://lh3.googleusercontent.com/aida/ALJJyrDT24E_eeFhzLBBW5VeUFxzwjaLZ46y28u-DrDgc8R3VRAJYMOTtF1qTztUOBBgJeqtOl_fXIa0ZJaT7UDbw55pyPJndF5qxqquJPUOmG_OEEyhvEtQCFQMXDS9E0lBTcYIeQrlDAysWXoxLi7xgCohSbgz1QfEC4U5lhphpW-JgVPcqqqXDaUroalGqW6Yd5my1mSce9bUexWVtdPkV2rdvmGJIgG5g6diDI_A4TiingOI3PGFD3-GkoY1eNA',
  heelSculpturalGold:
    'https://lh3.googleusercontent.com/aida/ALJJyrC0oyQktrS8-mq6qHJh-xOKHHMyxnsOhnuUxb8_HvmEqJBfQDwAKOlWO8225Ze62nTBQ3f7zSwlgfgsvx9bilJotHZTEsrxh8Vyr9QdB3HwRvA9GKnxstB9Pzn7Ae_diy1hFUZUSj6i3oIICCXPf2SHYiRH4IDMtLeyyaPIxDYOTq5HIffw6EToOQYyTh2O8KM0jmIJmdPv2XRfpkW5bgKPvpln_vf-yW3f1xQUXi3mVrtG27Ddf-5YydpgrWhL',
  heelMuleTerracotta:
    'https://lh3.googleusercontent.com/aida/ALJJyrBKGkx5r-sslJ1CWAckuSHbQ41g6-CDX6VqPbOrae_Z9GgrgLCpdrIsQCQJHsO7AbpZmnGb7_i3wfA5XkqVq15qf88M5_eIN7Dq6sFuKWRVsOVk0swQ9z0S-YgzgIC66v6nbqGttao95_crzQUGTtybxYRk_W_aMzkm0BjKMqc-1WJi5has9EOOwt_z1u8kesqXJHnOwP99FJvYBL9eFNFchd4WkKreRaCoMmZuRD61ONxDdMsHIXs8CgfLDFd6',
  heelWedgeEspadrille:
    'https://lh3.googleusercontent.com/aida/ALJJyrAzd8vXOVBQRwKj9chD9o8PMY82k6Nm66JySoGmAweNw05h2TR9MRkQx2FUkePBSJg5GQe7x5PUn28wmuz4ZnwG6w7ocvv7gUHKjG2Dbvt5xf2tXwiXQLgX7bD4ElwceQLO6kJlF8b0flUW9oJ3DSKi_BhQUYja8nNRvkI61EN1WkUkXijqSX_h5YCk56zo_h8biUH_RbssM9fG8RZmxZJibxfNlyGPaEJlcfLA7SsKIsKs8UzeDF-h4v5BfsgW',
  heelCrystalChampagne:
    'https://lh3.googleusercontent.com/aida/ALJJyrCAMyJrdbGYdfHVUJHhCw55gqIVsXInJLHYrwg4wrbfXh3P7tLV8IPqkUJr4OtIKluyus-bljf2M96Qz8NvCfNq705mkM2Mm2laWV0xv6VwqqlrVpBiCagUAuLwy5y9t_JtUz5ml1gB0UiBj9loikUyJnNmdgMVyOxWN6ES6evjkrGQ2nxj5-KpAFEQEjNTHuAHKD2KimJMtCLS61WruSvonIw-GedZoFwy2IUDa_NAvlxidQK6SNe87y2iZiQja5M',
  heelStrappy:
    'https://lh3.googleusercontent.com/aida/ALJJyrBMDtdluqzFwiNwU8uRJuoRS0bUPJSbe4ZP8FJbwPobQKzCURfCxGReJeHX9a8xN1fb1ih-BORuKMZ-a0IZkOcMKIyFxXvONiIKfgfm4z0vGqN5-OB6lR7Xhi5ySIP7b5703awFFDWB85imwCdcpFfIRwpAhLo0rKmSSc1rtyZKWPu6ByRMinagvgOZbOCG8ElYyaneBZKZqK86_Oe_cghJdfcBn8SFCchcR3F74DVaUmJK_FD8',
  heelMetallicSilver:
    'https://lh3.googleusercontent.com/aida/ALJJyrDBZJnojTFF88B7ubgByr8G7MUf6YBZ3_zEyT9Mas5KTKxTOVr-Qr4HXsO1iVhLML-_WVOoA_mOcxrdvVlXjMAtPRpyDEf-niS4a9B-fWXIW3pjNOnUxByRkpJSzJheWcBbPCiU6iir4AYodJBwrWQORsT9uDUcH4XSx6qWiI9jzsbzVJUNRuFXjwPcHKaXeh6iLtO9gST1CWfrT67ZbUn1ldzGUoB7yhbo2Is79_C7AlvdZs1SmdS-nVQ4tebe',
  heelBow:
    'https://lh3.googleusercontent.com/aida/ALJJyrCTCsb96D1x3CdDtadusw2MqTd5XhPXO59-ve7X4PXK1fkn-Pozt_n_OLZuyvGezBx2FwFgencLLdv-e4xNxFIiSpkFiHtFYkIlRo0nn9NgxLGCWIQzi8eypnQQ4vWJH90aXDbfjuab8n_vx0e2WkiyC_TDu44HZ3wRixtnqX8nCVpQqJaJnZlFMjhAzZUQrO5NiGvaZAOPalibFjYfXp2ysURiPM9UiVbB7WPVtawIcWo',
  heelPeeptoeBurgundy:
    'https://lh3.googleusercontent.com/aida/ALJJyrAbpWz6ryg_vqi9He7IIaG4z52hnUAp04A2R8A2s0KObos3XZcwWVYRCsk4dInEpxl9L3U7Va3y8srvInamB4_rEhgFuSsdHRGqlYDEFEXOEqjOzCpFUZkSHojQh0spWSCKNRBeu2Iwe6gNVFuc0X4vcLbbaOq-A5sc91ismv1XUg0uEUgD4nbxyGLAUeLzmGHmOzpdNp9HgfUCWUvd5tFI-pMVOwn_YKgfJotm6BW32GO87n4iDa_6rZi5YNJE',
  heelTstrapNoir:
    'https://lh3.googleusercontent.com/aida/ALJJyrC6axGGZcPBCjwT4LSUmRwbRePDC9LsswBZecQJ593L-6_J5LjVWbNfly2dGiwnDEN37drjvuEHndo7zzbtwAtQr_Bp3r-mhKbSgmb_H5bV-fmJe57wrdWTk9bGMxkPSiOtCQD0Ce1b4gVMMJ5JABUi0pABEEtLlNJh2okL6gUryrwe0wKRXUaeKNcKxyravLHPaNSYIHFUvcyf_iiJX9RlVtbGxkiG85kWkqaSwwPZET8FqMAz_UKl9IU',
  heelDorsayNude:
    'https://lh3.googleusercontent.com/aida/ALJJyrDt4qk8rhiu-ExS6a5psnzco2HxoMGP9bJ9OMANgi_BgJ_s2W_zV6DB9dKC2KWdaWW_FPF5-qXU615620noOG3piUS6Ge2uAr8_qKEGHFyrUSLYmn0huYC2ltZfjFrcekr-qt_fO-gLqBN5Urrw-dMBX9xvqKlUSdLQXUB5rVSIqvr0X_o5NyaLMSm0PF48CWmhqvmlXuaKset9p5AtZwKj8eK2ZsMyxmsXuf6hbL-KPXjQ_-FxBlccvxo',
  heelTransparent:
    'https://lh3.googleusercontent.com/aida/ALJJyrA3M-Ijmcnr8BipMdZ-SjFaiHtSkyY-xeyBMP7f4r2rfxrY-JoTI_R8Ig0-L-f-IxDYrnDxX0nxrT1ia69ESWMqKuJ9tCx_xsULbxPv3wJy0dRrHa7SIlnjfALzrddUI9ksrB2Ti0n2WcoMsNkgymgGAWtFUSQFdmvBwOq_3_XXAKB-k-AbJqQaaQnAQ4iBDMqOfzt-DUNnUmc2pevSnnliZV-kEnucqIw1gmqIRhGQyfj9T2Qg0cLEqdY',
  heelFeatherBlush:
    'https://lh3.googleusercontent.com/aida/ALJJyrASyTEY9Bdy3MNQFVlckRUaCavlKda4yQqMYwYAcSWcWqVxkF0K1D3fEFI83aFhBbPjANV2efttVWywfc9Iay3efDZxl9g9csiKLNEyfH1m5kpv3S3ixXDXHHXEXgrAhzHSOilFlX6Xkm78OGyAbccpznHQ6VTfE76hOiKmECrmhoC6TwyW7nTgPfdxZZ7Yb7rI6ZxvYs76djL7hMy4-dxVkXZFSd6CqY9T09FKoSLuBAKCqGAWzvZHgnunsw',
  flatBalletRose:
    'https://lh3.googleusercontent.com/aida/ALJJyrBcqyWJqz4lo1GUK4HoupHokgO0XmvD-L9R_cAR8dMO0f0EpqoutuoyEanQEueUondnuMm4qmHCvvv7JFaGGtnLxr6NyTXlowuLDVKKroagJPqOkeiUJSuLIx5XzcUh2tKQ87pg4cyPuxan3fwwN3QUJWN11C5dC6LvMKoL81sgKLuMc0WKpdNwn2diF6j9adIj2PYWmNHGu4iYdouYViCTnioKQeYvBAj1fo0aZLO4YKEbJlsKvL3IsAs',
  flatBalletNoir:
    'https://lh3.googleusercontent.com/aida/ALJJyrCGBJxnq7ueDYRztbeX_dyLpIcUhOGMbnm8XsHfIDUAFA_IRCH1sZO4uCa_sY8yf4lR1or1tQ44VMJsSns3XbRn_SiP06MWFwI0hwhzmvIByi6eFVVN3yv5S8IBSZlHdqYDMTQO8MSO4ZWzAXTlBMy8a4qkrEqCtkSMPDZA16sbV3tNTzgKeOm0qwKmL9cs-sB56gFzivHml-h_bmfhjxkEBOZno6ZsWLTifGCA3mbIOUuNV7ugd_LJFmA',
  flatMeshIvory:
    'https://lh3.googleusercontent.com/aida/ALJJyrCNcnAyfShIkdWnjWYUJWc-C9mrtfduUDi3pmJoaVNHPDpdH9mb2rynK1pn6BF8ufnp5mPJ5hJHTZji_JbZl9oTcVxTHaK36xES_40RpEMVIfSbaBkUQJTgAzj4G1fOVoXuBkxISpe_l2kz_Bcam8FiX0mmbV_QtPJu1j7dVf7uoBktysWuGdHKaOoKFw5jZu6PJgXjj1XK0gQ9MrDHohD3qpLIV00bi4Diz-U83DBYsnc_CJWL2gxeVg',
  flatEmbellishedNavy:
    'https://lh3.googleusercontent.com/aida/ALJJyrB6NQzC2KTOs-JzEeSe6dKGkaFgD4a1g7ALqHeK4QZ1M9BdwR_Yt9KLqm9GuJDOkRVXXL6P7eNBTEuxTFtImhIs2eEUkzaCCSCbHbYxnwQencLSfFjFY-Q7_dMEINgmuXNjjQoIxjKTird2pzxMwBCusD7qsLgYyTS6bDj6gGxdBmJdHX41ZMyErVRlaHhdT7Yvb3hZHJPiuGUnjDmPbfX41zgLrO-SXRxJ4TZGc8BSsSexy6FHKXfm7c_I48SVVg',
  flatEmbellishedPearl:
    'https://lh3.googleusercontent.com/aida/ALJJyrDYcN4voyBF2TAtUyCnItkmDOUeFM0ohA_SPhITVcDmGOgqmlsx7izwRqXSw508KilAnEz2Dpj4ymSq_KNsUutBbZn9dYmukiPE1ogFsXUa_558KV1s8rCyRFhfx-lAajqzG1W5-_hQ2Q2bNEXjfm9PqIUt2DCgPoVGZxlh2PNgx3YojEmVYvzLp3_gKeuZGKVQAhOpjhB4Y5KQ4JqffOYiSuMWyvZMf9XqjhzoSS5QlwzY8vklFQ0XR8jyLp4zJ-4',
  catFlats:
    'https://lh3.googleusercontent.com/aida/ALJJyrD9I9UCUDalITZWW9h-_iBM_CTOCkMDmdr3iTbfHyRuWxyL29Oo8iyt2yceYhNQ8w66A22q9D2Ufde5CCquR92SGivo4dsvqNOjU9cZ0hj2-Vw2EkLUVfTQO01whm-PoZeTys-f0HGCGsHKXB7dkDyzcIJ3faPUHg3BPJpzdtbRAsI00P9mNo0ShE8-7IKp_9dfo5An5zL6Tt3xDTG5M_Rku3WuA13nQbTyYenrwPoeEXaj',
  flatSlidesEmerald:
    'https://lh3.googleusercontent.com/aida/ALJJyrDN6r6DhabTvou8-3GnhRa-PwREdOSkilim96jBK990yq2b2vhrhmv_M8UGRe22lpItrN1KDphRMgpDfqmEYHzoUgzvN2Cq0JLVvVg8RVUa92eS3N-B45rrGYm804KbIohz4SLeUBP5Lo8sH6hTjx_EoaeaW4lbv_p4uS82WV3pul5RaUCY_6HoMEYBaMovjqgwlazouNn9INNrqPmlFfR9f-yu6-G20IWofSsEVTcDatwoggz3AefVUK_CH3E',
  flatSlidesCognac:
    'https://lh3.googleusercontent.com/aida/ALJJyrDGVNXTAbsf9Rkug6EYNXg4M49klMLZZbqs8lY9U-bkrQi3oS69EJ8sihCcE_bdOh60PmOfmgNKjl-HIQi_mdr3px3OaP1ES1r6Nee3K469TWBkvZsZararZUPqNSkUSKr732G25_rQ9FD61UcR04_SMN8L1SZjCRNPVwlN2f6mardW8VcYp1Fo5XsDmLPYwUymNyggRoR6ovQxjUDmQ2aIxT3VQoItm1fCnd1g0yYmipHpxWnmqpwtuqEsRA',
  flatSandalOlive:
    'https://lh3.googleusercontent.com/aida/ALJJyrCm1NPbOaBNI0kWYnW3lQ5an98-OHzmXwOyAYRXBmGe2GAg1sJ2mO9k9yvMqwieFVw2qh3qy1vMOfP-R1IHibZIthAjuoGmPpObvbL282SB2_3vMma74zTwCXbth3mjs1XhnJvCjWmZsfKINu0DMifhO1G1YvFDSiq5wl2hxnZ1nBfEnco3_c3vLwHUOG0-L_3qjYAVasH4y80Y1fIvPwrUd7VdJmu_zMU2SaxQ7aqCuwuNCEYUmud0845C',
  flatKolhapuriRust:
    'https://lh3.googleusercontent.com/aida/ALJJyrB6DdraIsJeQRQ5APGLBkWQYHK2fr4-vXLOLAwtf8HDxtXjzuS7yNLnGzxTiaS82KRz3EddCOvAGBem8ymhoLXvE5zsAIHPPJijKDT3WsQpZpiCj2WudEdUsV49pblc-M_Z6yC5B8RerUT-L752AihnONRAjhDg7UODU3xF6k_SssAEMYeV_LYLEj-js59X0OPXyBhpYfH4p8OzemjsU31_cceqm_ZbDy26AYOHjxyXginVo5Swiiyse4j7Nis',
  shoeSneakerWhite:
    'https://lh3.googleusercontent.com/aida/ALJJyrBeTyHE12m4xBtu9E1HVDQRnHz2Vd5ggFslL2AmgWe8L3ZCSN9KTdfh1HqzhOMnu20-kzmWNpBjhleWs1QOwq4iXfrVtfc6xtEJTjzBpqRMtBH81_30sKEni7nM3G5ZqzUwKD85SRypLwrqUaAnbtAsCd5sWd4CtKaPbPeXGc4JAMkv3zLaROXzicqjp0GUI-yZK7ll6UtpDSVvjoYZl6eDr_TKEXCJk5bjQZyyKcQmwY0T2KhF-n3tE4k8',
  shoeChunkySage:
    'https://lh3.googleusercontent.com/aida/ALJJyrAV82Pqo0WzNvFPEZRgyCqx6q2d8FNhgCSnomg6guOW6x7o1xbpM2JA5I3bcft9tvh9w6exWJaUwRTx-nbR4ONSBLt1808RICogT2TM23dW3d7uohFzfnMdvTTtuc8pgejqWEUBSCGcqXlqyJeDmC4NYS8x-uaDT_B-MYfLe_3UvA72UWq4JGtwjKtvagPbA_E_35SK-sBCQNVdTIDd3yjJ0S-sGArQ-XsneYPzuzTNPFwWyDYtgGDs2Iw',
  shoeChunkyBlush:
    'https://lh3.googleusercontent.com/aida/ALJJyrD8qlFL_zJdfDghGOWXWOPdHkdOJO5NNDF3d4ALzlxOp3VIWhN8MldgVVNusgpisCqI3XVfnWUfIEcfbyg4l29HBxtR6jGfM73Ji8iSkqnlG8TiV9XyyE1lv5wPE_WrEA9OsBhDpi9zStqzwAeSTKUpiP3hqXXuKR1Tn3Y5girQXElt1LFBdAqaY4FsEnG-uakn3VS5hruMrmKCGoDbettEf-F9fIADexfo5PKYQqQXBfVx64rJsP_YON4',
  shoeSneakerHightop:
    'https://lh3.googleusercontent.com/aida/ALJJyrD4zofxsaOQNs3Xby6QgixquRBkH5wytdYrZpt2-kMKrpphfDQzUqLnW8vtPjxsBoQ4l4NU4pViBHlAAzUlT-qzWsSU7JVM7l4LCBefTap1E-uQ4Wi_bKQqUrCSSkMloVv7CVVODzAn_23DLcxpfS2Lylobm7LsLZy-aemxQ9U1xKcCtV-AiMShZLir97n3IdRk_Cd-noCTmDY87lpcYEXlUQhkyUdotX0pHsxTFyRBpfT09zP4Qr19GF1JF30',
  shoeLoaferBurgundy:
    'https://lh3.googleusercontent.com/aida/ALJJyrDV26HMqjKlUC-YSVRdhe9-JJ5IrayxfcyREGv7WEy0VNH5qXDp8YhfM7iRyur4uyyB6yy_Q4ARzQhF2T24TEmG-HclTSVGvoGxDocyahlAETpGWFuf0Gtk51UtZo4V0bWaTsC-ap6gKw8Apx1SKSYIBBOgBbGcKcD8JhHEbKD13p1iwYyMkRdFZKt39yB6mZhQ32v02Of8e7RfDGRBjuotgQ6cOdAKLIbDramfE_A02hoXXj9rq_3kZrh02Xzy',
  shoeLoaferEspresso:
    'https://lh3.googleusercontent.com/aida/ALJJyrDWpWPMNr3_aiTjrjBHFdY6_SK3Lu7i2CCfnbSh-Dl7DRk8ZbkkmA7Jd9OUk-bxn_GdutAFLadWO20UjWHrEM-TZp-sf3DJwu7x-WBbiJRQ3LY1Wtu9RjGcynuIgWhH9Hekir-NMO5SUlZYPKrLLbUDtG49BKuGs0C1zRHAzpTAxlCkk9wunv2JY6d0zjworeJE599F2hdQmG78TnbGPdWjAnl3e4PUf2agAXAH-R8uJhFmxL7hfNaYfhXIo5eY',
  catShoes:
    'https://lh3.googleusercontent.com/aida/ALJJyrCg86pmRrf_fsNmNv01UBtfWz6VraHQZMKeRsU2hZkifGl2lKYY43umDV22T-Pr6lKy3E6MvZ1qfbhey4tc-rINWs-qD0xTKdobjtvleUUr3WtIIxSWXSCJp2QMsKCyao4hJQP73rXY-bLZaMiubfgXyGo7qYtPTa-womZkkcoD7bosGu06ZmSEg6es68tX-bCDArfha1Ouf7ab6E8ILim9QnUSNsoBPbcCYF6G4SzEGNoB',
  shoeFormalNoir:
    'https://lh3.googleusercontent.com/aida/ALJJyrCoMjzGhag7M0HmqwpPGBqSMIPDVX2RMDiDoTE1gy_d4wKU23jX1vc_ytrTlPK5OfBvk5DrLdK3LHBrsrjCT3Su4nZevmZRqZ2afiaN_D_QaUwEcBpRCjcgmpOLIM-tYMOmRqd8G38TZt7ZBtk9DrNTTiQmS2hv-6yct4cVuRomMTymZJDvJHpfjT13ii9qjElPz1w7i5InFiy-UMHBLOf5NJhwfAlpCGclpWFX5kvUsoXp7ZTiIlqDiQ',
  shoeFormalCognac:
    'https://lh3.googleusercontent.com/aida/ALJJyrB-Ao5Cxhlpy_-YgxkDWRwijYEMkE8tS8ncpFi8DGpwnI0oRIfcmXuW7imYP5DJ35JuXrwDn0adupHB6YszSlnHE3wQptF1a7r4bcznUvhUzcnl8h7RbOeFEcKLobsnFeVy2M9BmfvMHkQr4dwjj8FbOWqjt4yRbbaTKF3b6ERX5yRTCdkkKz9E6dFxHPBMk9jAlGNxSpgpo9rGqiyUkWISpNZt4mPL1aiqtecAHOixJezFtB59p3nrPIcWbg',
  shoeMaryjaneCrimson:
    'https://lh3.googleusercontent.com/aida/ALJJyrCSfsPnMKF_bJ0mCQmKFtP8Pe5laiARwR8beBuXUzh1sVU2aGunBCg6XBAiSjLNH0igrQCFBzP6KuOKHw_L3sQOrzCocHIWe4Y3xoerrr3nsWzII-6fuaXpFd_fai16qgCPQRdGGPcjx8-p4ZXXSdoXP9WrUvyNBdk-hnJJcyySo60zY6SrvunOQQ_xvEyYoP1DoOspKjhGO-bHkLu1aaObzWAg_0ONxeamjBcESqrgiC1t2AWmeK-dgDHmQ-Twag',
  catBoots:
    'https://lh3.googleusercontent.com/aida/ALJJyrByHx9OguCW98QIeCMObNTAje7t-lapS3RZRo5uWf2_DVUNv-KzGmBFiErFElmDaEVPGj31azkZp8zj4Qs6iiQuKvj5gbIDv7S-QVY7NFXLu_RzllMgQTTK9NzM1MgB-NuKKGqeJV7p2Fzk38f2Gmr-YyfBY3p_ucrG68yrYgoDF72Pjo-cZBfj-ce8QKpZBLw472dAFWIWKzYYwH565wCc7e7YjE8scA5uJ3jw-CXSlSRl',
  bootChelseaNoir:
    'https://lh3.googleusercontent.com/aida/ALJJyrDMRXG9JGzQTeK-TsHjL98sBlsevfLmZfGvE0e5ydaq5OuLTum03yOItfiNonHSG6OytT6xICnds5GOysqCvjDsj0PTVwpPPRxtvJn2ucnaIjeG-Wx_v9xo1GIsKb9uoLeQ1_hyBnNyMSpQ8M3E6j5jDIil2ILklwEU3ztNHrI62Yxw90oZ9YwHBch3CRH5D1I3dhvQ2CGlbU3El9FqBPZ-5zTgBIjr7DrvdGbHSOognEci0eFGIi4HpAVq',
  bootKneehighCognac:
    'https://lh3.googleusercontent.com/aida/ALJJyrDy5oCjJagxrZzMSqjoS7S0j5uTNULpxneuJ37bid7qmxAvlYRUQfUXOBxUvEHMlXsgSZZgFJGJyf1REj1ptULkQM7451BkEXuxevIQ8ZPko61gmV6tbuFzWOIWM58EQpendhfBTKuqEJEgjwNOdRdIO7mFESMFMBcEB0gRSZRReDqTx4WlK2ve6Xe_CbuKQvpvusowAQajfmEaDrvEOWBDxmbPxhbM1x_qOoTqqthr4BoUifck22WJyCDFoCCC',
  bootWesternSuede:
    'https://lh3.googleusercontent.com/aida/ALJJyrBRQR_rq1KHbpU6PQQ1cZgrnMSHtKPW1PVH9FRolRUJ05N9Iwz0q2B9PjILqK73pLcOsjdWJXuSPrb-0PoB1MIqxtI3BN4logvQhh2XTrWTfXMIzDl6gNCbdPwhmKK4f00L6wkxDLkE5jEq96sOKCWZsAzpqDgIXi9KSU3faisB_GTkw9bOWP2KW13Qj-Jrxil2klJWez-sPB4VX2OZo8RLweNYncqqoEhFXwCSC44eRguIsvnE3xFSq4A1',
  bootCombatOlive:
    'https://lh3.googleusercontent.com/aida/ALJJyrAmP6Lty_wMY3R301rLXqYIcJuEcf2fPMA6hDjJCtLv3PExI8lgSYpxHxL1tNJeo312W342GF-IzaLxQ4SGwJyLB3MPifffpkE8C1OTg9xD67u3MCCOuL_V7x-eGBwwPwRd0DpIoIwwTgeSolBPd-_CH0QdyEHMb5oiOH1ivP0_Wfca41WxA6SOZpSl9G9lgl0KMAk11NmY_4aR7DfyeyrupK1xIYOXq_Cw7ctUDKlQED3g3rpyHzB10nfg',
  bootPlatformEspresso:
    'https://lh3.googleusercontent.com/aida/ALJJyrB7K2yqnH0VL8NeyPDb4JQ-VYklpz8uU8pdnV8iIoeshl3Nezo9yZh4Bne8DLfzXabIyjv2Lq3TA28UcD__N716qmGOuEb0W4Hrn5NVEqzbR5M6-0UcFLEMp8QLbxZgdG6vBtOpHXOAW6D7C5LWIidUXvUWNTqhkdhj3V3KlOEfqW0fKABKVtxjcOaV99UlFXlPQ3nuafqb3-SW3bp61wpwGQMsyJ49d9-0jlTudwO95LwSNBkKvRRv2vx4qbunUw4',
  bootSockBurgundy:
    'https://lh3.googleusercontent.com/aida/ALJJyrAW--SL3hSJmdwgsRUkWWzGWjso0j_szf1gkaJLrhAsQs2Ka7SWIYDHxYytnjF_cluovcVA0dCiNB3u5eaWmjKuT6niedyG8C6Lh0QaRH5nTv-xLABe2xPesV2dfbVCnYDjFZnmSiLALEaFGQ7yojcBWW1bWcJwvjsAuJQg3HFF92bWqD16oSwmWwja_sxNyRU5fACuRGzj6shLKTPW7cjFsCBcRdg_1zXOPE73Vcoa6Kx7oXarHSmWIc_pag',
  editorialBanner:
    'https://lh3.googleusercontent.com/aida/ALJJyrAEQA1ayjG2eQN7WUqX59X9mYwsSv2aqDuNp93gdoTMIKfLea654G0BQabr1E_8z_3-nF_H2EM7EuGvQxY3Bqqkm1QTPwpGptUKrGUP_PkXP8aAGYuTyUPGmK0EtUQM7g_quxP4suc0xK19wJL3Wjchcs9OAnXrjVQQoWldwB5dP-hlye_MgRqZklVivQWgPv_1N_jHFcJMeVqwSBK6sKxTZYc2EHGRbTpM77J_LbmIE8Oj2kCRKUa2-Q',
  journal1:
    'https://lh3.googleusercontent.com/aida/ALJJyrCfTP9REW4I9eZBxjzqsW9PL3Zl87Lau86cprH_1C6gv82vGqTn2IysiEGHRrCSkTPODWMg7H4-Y6SLAZnNwZGadWT7xg5jiTKFXDhrCEgzoXBTZ8-PR319r73o-7nH_jUV1Gtt7J3uyYx9MJoJ5xhLbZGdAob48rT6beLnaIfNmX8pSpnJ9VKp0ooaWV6ChHZakiRWPHwJYcprJnpRG9BlOHWHL7EklEI1EatTHmZwvUPE',
  journal2:
    'https://lh3.googleusercontent.com/aida/ALJJyrC31IOKssWeC72CFaz7B5oIbPT2w-3JERsxMO5WjsHtjW6gbfh2gpqexwfmoQeSRuWn-625suLAnsuSQTvC0Sm_PLi1yV5LApwKrL4F8E8VKS4Rcs7iV6PEM1a2WsbIHtMJ5UZa9Yiw9KG1MfVZEJeYEKhqVdemnVp3xicbMAntaOUh_5Oe5WxiPDPxXhrqvX8kA_EV-KGShOYEw1ABxg9fxu2TqIZt9xKAhL_GpFwHS34',
  journal3:
    'https://lh3.googleusercontent.com/aida/ALJJyrBtC8jhNjE77ExaSj8EJCQK3dm_Mj6f7zVV9pk7gztTk5LYv6DGH_oKe_BSHEize5711ul6tV8Aaee4PYUpJxWNE6xiJp7v6B1sJy_yLWiN-yoYittxJt4AmJbghYxvrrajwJtwp4IR2F1oDBp65YqnZt30YkqXdZ1NyIj_6Kykw8_Aofk0_rNbjWBhrToNpQv52pFFYQSUrI2MKoNqKZD5rOZ716k-iRwPj08Z_cRszrNi',
  blogIntroCollage:
    'https://lh3.googleusercontent.com/aida/ALJJyrCItcC92RgABg-ZWDStoz865Ql84WUlffXqTcInhZ6BBP9GOgAy3mRN83YjgIg7OWFNr_mROZSirFek6FrGgnTQqCWEphIqsnrYdZWt2jopGw5RXGbWQTwDyZdQXafLuOJroxEXcIBgC71FbGwSA4MDHsltsk3DeJJFZZ8X3znjm1SWW7uGKDbOpxRN-opYbWCrbpCR2ofWicw-gU176rDF_3m7CT8rZ-emtjwEsPXylx_WOQa3hMvnr2e9Zg',
  blogPersianRider:
    'https://lh3.googleusercontent.com/aida/ALJJyrA4qM4jkMwXTioAvtm-U-Ro1GN6qZkH6dxywjq_pBqUd-jgg8hIRn23uqfZXoJyUvG_d5SWgJm7nwZnKcbEtmD1YqJsX8BOVGrUiN8cHQ6cEwzNl5vOIeCTQMTJMDvC7Z8Q0JOtzjJ859inKvmU39B8SAAaerO2dSLL4hBu2A7LJD-c9lxkyOtJKakZxPc5V3ylOV3TVXbSgvq9kuVU7Ji31ujaHB1yW8iNZVJba-N2mwD7bXqTXgA3UfgFww',
  blogEuropeanMen:
    'https://lh3.googleusercontent.com/aida/ALJJyrCzcggswEedmgGMWeSYAVZmnxbNe0DFjbFkLdBJTw69vSelhWk1G6RR0gfkOFcwoUD_U4xRdVbCRJ1EiF_rOM9R0Nrw-jFrp8RGRYEhBRDWUvUNkw_bV_poQYMbkB2nPUpBPlXgf4rD8BbAIIQ9JXbLLUXOzLcN-TS46O-W8tPkOkSIrQv4nDZVgeZvPTrT3643nSsPao13FfUTT4ISDfjmSAODIf1t4m6QayxCSACk212Uo-s7izDaiVAO',
  blogLouisXiv:
    'https://lh3.googleusercontent.com/aida/ALJJyrCIXr5biDK317vyzyhVzI65afJZsGHwoYLGRfw3aAkALsTrUyLhbygVh6g-U_GnAkufHFNWDB5XrbwsqlBf3rWb5IYKUE1YnnggyOGHeUm_h4K1i7X60mvEgo74mFsakHWlEmJ2ntRq7SCRvGPc3hXqLY-FOVL2izHLukZMZISrPTbXHsTjoy5uvh3XHe9OQWgEaw1JbUBAoKbTgOx8xajKEtXzRfNDxIxwQFjYh1yzBqB6PK9E8o6Q',
  blog18thWomens:
    'https://lh3.googleusercontent.com/aida/ALJJyrCw2whs4i-oYpbY2Lb_fIiJICdEWb2zdl3WlfQ0gbwmadXhkrfLCIgqI9aqWAhQE83jjXE4WrZYTTZAz9lreJ6ncHW_4kCpUccEOGw1nBkj-zdKOo2pO3zAyJWWoPqNne0K_t4rZ58ls6lpSdNv0P0KYYNPnjQ7E9jWVAi6iSHQoEi9nx1_jWhICQzFcDOC7eYO40uTeJRr15QcdHf_NfPrncc68qIWyW1j1ea9acxeClY6ZCHbIYcrGA',
  blog20thCentury:
    'https://lh3.googleusercontent.com/aida/ALJJyrA_MbW2-Rwa7oZ8h6_au3azssjSjwVLFfFerUb-XCTsiGYsVQ3DZr-CHZK-MZuK0Iy9ISn0fmhhy3d08Q2f9a14LaWkyY51uMNQyib1g-LzlIV9O1Cp3Wo3V-by98M2QK7fgFJCp4q5l29DM4ZvnwFIVcdDRCGRNYUdv2BqhgaG9FG3lvv8o6a0FKwJFlv0p86rZxAT9a4UUATmtUAEAeVMIKd-vaLhCStWHTGU6apAvWhwSgzHdCRybYVY',
  blogModernRunway:
    'https://lh3.googleusercontent.com/aida/ALJJyrAP8aIOhcGy4uXTdP-KTsEPR52rCVlqYG9NvK_Ntwv1B-ZiRjZHXIQ035kIyZ9yYwQ2-f1Z8yojJIyJoRF5-tKBzhxQMJT5zLG0VzWXh2LugJR5uShuq4N_QBSpyt33raktep7PV3iCP2aHgEXwtMb9hnAy2o63qRL9ZTm5Kmz97Cr3PPOGnKiJjU4WC7iPmINoJ9aXp6y_VfhNjjKvMKFC7LjQcJLpUrbAFONfQ81TMne25_qRKxMnU2I6',
} as const;

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: 'look-01',
    labelLine1: 'LOOK 01 —',
    labelLine2: 'THE POWER PUMP',
    mainImage: IMAGES.look01Main,
    mainAlt: 'Look 01 full-length charcoal blazer suit with ivory and burgundy pointed pumps',
    closeupImage: IMAGES.look01Closeup,
    closeupAlt: 'Close-up of ivory leather pointed-toe pump with burgundy patent toe cap',
    targetPage: 'heels',
    targetCategory: "D'Orsay Heels",
  },
  {
    id: 'look-02',
    labelLine1: 'LOOK 02 —',
    labelLine2: 'AFTER HOURS',
    mainImage: IMAGES.look02Main,
    mainAlt: 'Look 02 full-length black midi dress with deep burgundy leather boots',
    closeupImage: IMAGES.look02Closeup,
    closeupAlt: 'Close-up of smooth deep burgundy leather pointed-toe stiletto ankle boot',
    targetPage: 'boots',
    targetCategory: 'Sock Boots',
  },
  {
    id: 'look-03',
    labelLine1: 'LOOK 03 —',
    labelLine2: 'EVERYDAY ELEGANCE',
    mainImage: IMAGES.look03Main,
    mainAlt: 'Look 03 cream linen trousers with cognac slingbacks',
    closeupImage: IMAGES.look03Closeup,
    closeupAlt: 'Close-up of sleek cognac leather pointed-toe kitten-heel slingbacks',
    reverseOnDesktop: true,
    targetPage: 'heels',
    targetCategory: 'Slingback Heels',
  },
  {
    id: 'look-04',
    labelLine1: 'LOOK 04 —',
    labelLine2: 'THE STATEMENT HEEL',
    mainImage: IMAGES.look04Main,
    mainAlt: 'Look 04 burgundy satin evening gown with statement heels',
    closeupImage: IMAGES.look04Closeup,
    closeupAlt: 'Close-up of champagne metallic crystal-embellished strappy stiletto sandals',
    reverseOnDesktop: true,
    targetPage: 'heels',
    targetCategory: 'Embellished Heels',
  },
];

export const HOME_HEEL_EDIT: HomeHeelCard[] = [
  { id: 'he-1', category: 'Stilettos', filterCategory: 'Stiletto Heels', name: 'Valentina Crimson', priceDisplay: '₹11,400', image: IMAGES.heelStiletto, alt: 'Valentina Crimson Stiletto' },
  { id: 'he-2', category: 'Block Heels', filterCategory: 'Block Heels', name: 'Aurelia Emerald', priceDisplay: '₹9,800', image: IMAGES.heelBlock, alt: 'Aurelia Emerald Block Heel' },
  { id: 'he-3', category: 'Kitten Heels', filterCategory: 'Kitten Heels', name: 'Margot Noir', priceDisplay: '₹9,250', image: IMAGES.heelKitten, alt: 'Margot Noir Kitten Heel' },
  { id: 'he-4', category: 'Platform Heels', filterCategory: 'Platform Heels', name: 'Noemi Gold', priceDisplay: '₹13,900', image: IMAGES.heelPlatform, alt: 'Noemi Gold Platform' },
  { id: 'he-5', category: 'Slingback Heels', filterCategory: 'Slingback Heels', name: 'Camille Cognac', priceDisplay: '₹10,800', image: IMAGES.heelSlingback, alt: 'Camille Cognac Slingback' },
  { id: 'he-6', category: 'Mary Jane Heels', filterCategory: 'Mary Jane Heels', name: 'Clara Patent', priceDisplay: '₹8,950', image: IMAGES.heelMaryjaneBlack, alt: 'Clara Patent Mary Jane' },
  { id: 'he-7', category: 'Sculptural Heels', filterCategory: 'Sculptural Heels', name: 'Solenne Sculptural', priceDisplay: '₹14,500', image: IMAGES.heelSculpturalGold, alt: 'Solenne Sculptural Gold Heel' },
  { id: 'he-8', category: 'Mule Heels', filterCategory: 'Mule Heels', name: 'Sienna Terracotta', priceDisplay: '₹8,400', image: IMAGES.heelMuleTerracotta, alt: 'Sienna Terracotta Mule' },
  { id: 'he-9', category: 'Wedge Heels', filterCategory: 'Wedge Heels', name: 'Paloma Wedge', priceDisplay: '₹7,800', image: IMAGES.heelWedgeEspadrille, alt: 'Paloma Espadrille Wedge' },
  { id: 'he-10', category: 'Embellished Heels', filterCategory: 'Embellished Heels', name: 'Celeste Crystal', priceDisplay: '₹15,200', image: IMAGES.heelCrystalChampagne, alt: 'Celeste Crystal Embellished Heel' },
  { id: 'he-11', category: 'Strappy Heels', filterCategory: 'Strappy Heels', name: 'Elena Strappy', priceDisplay: '₹10,200', image: IMAGES.heelStrappy, alt: 'Elena Midnight Strappy Sandal' },
  { id: 'he-12', category: 'Metallic Heels', filterCategory: 'Metallic Heels', name: 'Lyra Silver', priceDisplay: '₹11,900', image: IMAGES.heelMetallicSilver, alt: 'Lyra Metallic Silver Heel' },
  { id: 'he-13', category: 'Bow Heels', filterCategory: 'Bow Heels', name: 'Colette Pearl Bow', priceDisplay: '₹12,600', image: IMAGES.heelBow, alt: 'Colette Pearl Bow Pump' },
  { id: 'he-14', category: 'Peep-Toe Heels', filterCategory: 'Peep-Toe Heels', name: 'Vivienne Burgundy', priceDisplay: '₹10,600', image: IMAGES.heelPeeptoeBurgundy, alt: 'Vivienne Burgundy Peep-Toe Heel' },
  { id: 'he-15', category: 'T-Strap Heels', filterCategory: 'T-Strap Heels', name: 'Josephine Noir', priceDisplay: '₹11,100', image: IMAGES.heelTstrapNoir, alt: 'Josephine Noir T-Strap Heel' },
  { id: 'he-16', category: "D'Orsay Heels", filterCategory: "D'Orsay Heels", name: 'Camilla Nude', priceDisplay: '₹9,600', image: IMAGES.heelDorsayNude, alt: "Camilla Nude D'Orsay Pump" },
];

export const HEELS_CATEGORIES = [
  'Stiletto Heels',
  'Block Heels',
  'Kitten Heels',
  'Platform Heels',
  'Wedge Heels',
  'Mule Heels',
  'Slingback Heels',
  'Mary Jane Heels',
  'Sculptural Heels',
  'Strappy Heels',
  'T-Strap Heels',
  'Cone Heels',
  'Flared Heels',
  'Peep-Toe Heels',
  "D'Orsay Heels",
  'Embellished Heels',
  'Bow Heels',
  'Metallic Heels',
  'Ankle-Wrap Heels',
  'Espadrille Wedges',
] as const;

export const HEELS_PRODUCTS: ProductItem[] = [
  { id: 'heel-1', catalogue: 'heels', category: 'Stiletto Heels', badge: 'BESTSELLER', name: 'Rhinestone Stilettos', price: 3599, priceDisplay: '₹3,599', profileLabel: 'Heel Profile', height: '95mm Stiletto', material: 'Crimson Patent Leather', description: 'Statement heels with rhinestone details and a razor-sharp pointed toe.', image: IMAGES.heelStiletto },
  { id: 'heel-2', catalogue: 'heels', category: 'Block Heels', badge: "EDITOR'S PICK", name: 'Low Block Heels', price: 1799, priceDisplay: '₹1,799', profileLabel: 'Heel Profile', height: '55mm Architectural Block', material: 'Emerald Silk Velvet', description: 'Comfortable low-height heels balanced on a sculpted geometric block heel.', image: IMAGES.heelBlock },
  { id: 'heel-3', catalogue: 'heels', category: 'Kitten Heels', badge: 'BESTSELLER', name: 'Kitten Heel Pumps', price: 1999, priceDisplay: '₹1,999', profileLabel: 'Heel Profile', height: '45mm Comma Heel', material: 'Jet Black Italian Suede', description: 'Minimal heels with a short heel and sleek pointed vamp for all-day poise.', image: IMAGES.heelKitten },
  { id: 'heel-4', catalogue: 'heels', category: 'Platform Heels', badge: 'NEW ARRIVAL', name: 'Platform Sandal Heels', price: 2999, priceDisplay: '₹2,999', profileLabel: 'Heel Profile', height: '110mm Heel / 25mm Platform', material: 'Champagne Metallic Satin', description: 'Elevated platform with an open design and delicate ankle strap.', image: IMAGES.heelPlatform },
  { id: 'heel-5', catalogue: 'heels', category: 'Wedge Heels', badge: 'BESTSELLER', name: 'Wedge Heels', price: 2199, priceDisplay: '₹2,199', profileLabel: 'Heel Profile', height: '75mm Continuous Wedge', material: 'Ivory Canvas & Leather', description: 'Continuous wedge-shaped heel offering effortless stability from garden to gallery.', image: IMAGES.heelWedgeEspadrille },
  { id: 'heel-6', catalogue: 'heels', category: 'Mule Heels', badge: "EDITOR'S PICK", name: 'Mule Heels', price: 2299, priceDisplay: '₹2,299', profileLabel: 'Heel Profile', height: '70mm Sculpted Heel', material: 'Terracotta Suede', description: 'Backless slip-on heels in supple terracotta suede with a modern square toe.', image: IMAGES.heelMuleTerracotta },
  { id: 'heel-7', catalogue: 'heels', category: 'Slingback Heels', badge: 'BESTSELLER', name: 'Office Slingbacks', price: 2499, priceDisplay: '₹2,499', profileLabel: 'Heel Profile', height: '65mm Tapered Heel', material: 'Burnished Cognac Calfskin', description: 'Sophisticated formal slingbacks finished with a brushed brass buckle.', image: IMAGES.heelSlingback },
  { id: 'heel-8', catalogue: 'heels', category: 'Mary Jane Heels', badge: 'NEW ARRIVAL', name: 'Mary Jane Heels', price: 2699, priceDisplay: '₹2,699', profileLabel: 'Heel Profile', height: '60mm Block Heel', material: 'Glossy Noir Patent Leather', description: 'Classic twin-strap silhouette with a modern sculpted block heel.', image: IMAGES.heelMaryjaneBlack },
  { id: 'heel-9', catalogue: 'heels', category: 'Sculptural Heels', badge: "EDITOR'S PICK", name: 'Sculptural Heels', price: 3799, priceDisplay: '₹3,799', profileLabel: 'Heel Profile', height: '85mm Architectural Gold', material: 'Black Calfskin & Sculpted Brass', description: 'Artistic geometric heel structure uniting architectural drama with balance.', image: IMAGES.heelSculpturalGold },
  { id: 'heel-10', catalogue: 'heels', category: 'Strappy Heels', badge: 'BESTSELLER', name: 'Golden Strappy Heels', price: 2799, priceDisplay: '₹2,799', profileLabel: 'Heel Profile', height: '85mm Slim Heel', material: 'Midnight Navy Silk Satin', description: 'Minimalist tubular straps wrap the ankle for luminous evening occasions.', image: IMAGES.heelStrappy },
  { id: 'heel-11', catalogue: 'heels', category: 'T-Strap Heels', badge: 'NEW ARRIVAL', name: 'T-Strap Heels', price: 2499, priceDisplay: '₹2,499', profileLabel: 'Heel Profile', height: '70mm Vintage Heel', material: 'Patent Noir & Brass Buckle', description: 'Vintage-inspired T-shaped straps framing the instep with timeless grace.', image: IMAGES.heelTstrapNoir },
  { id: 'heel-12', catalogue: 'heels', category: 'Cone Heels', badge: "EDITOR'S PICK", name: 'Cone Heels', price: 2699, priceDisplay: '₹2,699', profileLabel: 'Heel Profile', height: '75mm Tapered Cone', material: 'Burnished Cognac Leather', description: 'Distinctive cone-shaped heel offering architectural poise and easy wear.', image: IMAGES.heelSlingback },
  { id: 'heel-13', catalogue: 'heels', category: 'Flared Heels', badge: 'NEW ARRIVAL', name: 'Flared Heels', price: 2899, priceDisplay: '₹2,899', profileLabel: 'Heel Profile', height: '80mm Flared Base', material: 'Optical PVC & Silver Leather', description: 'Wider heel base with a flared silhouette paired with minimalist clear straps.', image: IMAGES.heelTransparent },
  { id: 'heel-14', catalogue: 'heels', category: 'Peep-Toe Heels', badge: 'BESTSELLER', name: 'Peep-Toe Heels', price: 2399, priceDisplay: '₹2,399', profileLabel: 'Heel Profile', height: '75mm Classic Heel', material: 'Burgundy Smooth Calfskin', description: 'Open-toe design with a classic heel for effortless warm-weather elegance.', image: IMAGES.heelPeeptoeBurgundy },
  { id: 'heel-15', catalogue: 'heels', category: "D'Orsay Heels", badge: "EDITOR'S PICK", name: "D'Orsay Heels", price: 2799, priceDisplay: '₹2,799', profileLabel: 'Heel Profile', height: '85mm Pointed Pump', material: 'Warm Nude Patent Leather', description: 'Side-cut design with an elongated silhouette in minimal sand-nude leather.', image: IMAGES.heelDorsayNude },
  { id: 'heel-16', catalogue: 'heels', category: 'Embellished Heels', badge: 'NEW ARRIVAL', name: 'Crystal Embellished Heels', price: 3499, priceDisplay: '₹3,499', profileLabel: 'Heel Profile', height: '90mm Evening Heel', material: 'Champagne Silk & Cut Crystal', description: 'Sparkling crystal detailing crowning luminous champagne silk pumps.', image: IMAGES.heelCrystalChampagne },
  { id: 'heel-17', catalogue: 'heels', category: 'Bow Heels', badge: 'BESTSELLER', name: 'Bow Accent Heels', price: 2899, priceDisplay: '₹2,899', profileLabel: 'Heel Profile', height: '85mm Stiletto', material: 'Pearl Ivory Silk Satin', description: 'Feminine heels with decorative architectural silk bows for bridal and evening wear.', image: IMAGES.heelBow },
  { id: 'heel-18', catalogue: 'heels', category: 'Metallic Heels', badge: 'NEW ARRIVAL', name: 'Metallic Silver Heels', price: 2999, priceDisplay: '₹2,999', profileLabel: 'Heel Profile', height: '95mm Stiletto', material: 'Mirror Silver Calfskin', description: 'Reflective silver party heels engineered for midnight celebrations.', image: IMAGES.heelMetallicSilver },
  { id: 'heel-19', catalogue: 'heels', category: 'Ankle-Wrap Heels', badge: "EDITOR'S PICK", name: 'Feather Detail Heels', price: 3299, priceDisplay: '₹3,299', profileLabel: 'Heel Profile', height: '90mm Evening Stiletto', material: 'Dusty Blush Satin & Feathers', description: 'Dramatic feather embellishments and delicate ankle-wrap ties in dusty blush.', image: IMAGES.heelFeatherBlush },
  { id: 'heel-20', catalogue: 'heels', category: 'Espadrille Wedges', badge: 'NEW ARRIVAL', name: 'Espadrille Wedges', price: 2499, priceDisplay: '₹2,499', profileLabel: 'Heel Profile', height: '80mm Braided Jute', material: 'Ivory Cotton Canvas & Jute', description: 'Summer-inspired woven wedge heels with hand-braided natural jute soles.', image: IMAGES.heelWedgeEspadrille },
];

export const FLATS_CATEGORIES = [
  'Ballet Flats',
  'Mesh Flats',
  'Pointed-Toe Flats',
  'Satin Flats',
  'Embellished Flats',
  'Slides',
  'Kolhapuri Flats',
  'T-Strap Flats',
] as const;

export const FLATS_PRODUCTS: ProductItem[] = [
  { id: 'flat-1', catalogue: 'flats', category: 'Ballet Flats', badge: 'BESTSELLER', name: 'Céleste Blush Ballet Flat', price: 1899, priceDisplay: '₹1,899', profileLabel: 'Sole Profile', height: '10mm Stacked Leather Heel', material: 'Dusty Rose Lambskin & Satin Ribbon', description: 'Glove-soft dusty rose lambskin ballet flat finished with a hand-tied grosgrain bow.', image: IMAGES.flatBalletRose },
  { id: 'flat-2', catalogue: 'flats', category: 'Ballet Flats', badge: "EDITOR'S PICK", name: 'Élodie Noir Square Ballet', price: 2199, priceDisplay: '₹2,199', profileLabel: 'Sole Profile', height: '12mm Low Block', material: 'Jet Black Italian Patent Leather', description: 'Sculpted square-toe ballet silhouette in glossy noir patent leather with a slender instep strap.', image: IMAGES.flatBalletNoir },
  { id: 'flat-3', catalogue: 'flats', category: 'Mesh Flats', badge: 'NEW ARRIVAL', name: 'Ivory Sheer Mesh Flat', price: 2299, priceDisplay: '₹2,299', profileLabel: 'Sole Profile', height: '10mm Leather Sole', material: 'Warm Ivory Woven Mesh & Suede Trim', description: 'Breathable sheer woven mesh flat trimmed in supple ivory suede for warm-weather poise.', image: IMAGES.flatMeshIvory },
  { id: 'flat-4', catalogue: 'flats', category: 'Pointed-Toe Flats', badge: 'BESTSELLER', name: 'Zoya Midnight Pointed Flat', price: 2499, priceDisplay: '₹2,499', profileLabel: 'Sole Profile', height: '15mm Evening Flat', material: 'Midnight Navy Velvet & Cut Crystal', description: 'Sharp pointed-toe flat in plush midnight navy velvet crowned with a faceted crystal brooch.', image: IMAGES.flatEmbellishedNavy },
  { id: 'flat-5', catalogue: 'flats', category: 'Satin Flats', badge: 'NEW ARRIVAL', name: 'Champagne Silk Satin Flat', price: 2599, priceDisplay: '₹2,599', profileLabel: 'Sole Profile', height: '12mm Satin-Wrapped Heel', material: 'Champagne Silk & Freshwater Pearls', description: 'Luminous champagne silk flat hand-embroidered with clustered freshwater pearls.', image: IMAGES.flatEmbellishedPearl },
  { id: 'flat-6', catalogue: 'flats', category: 'Embellished Flats', badge: "EDITOR'S PICK", name: 'Meera Pearl Embellished Flat', price: 2799, priceDisplay: '₹2,799', profileLabel: 'Sole Profile', height: '12mm Cushioned Sole', material: 'Soft Champagne Satin & Pearl', description: 'Festive embellished flat featuring artisanal pearl clusters along a tapered vamp.', image: IMAGES.catFlats },
  { id: 'flat-7', catalogue: 'flats', category: 'Slides', badge: 'BESTSELLER', name: 'Paloma Emerald Woven Slide', price: 1999, priceDisplay: '₹1,999', profileLabel: 'Sole Profile', height: '15mm Cushioned Sole', material: 'Emerald Green Intrecciato Calfskin', description: 'Hand-woven emerald leather wide-band slide designed for effortless resort afternoons.', image: IMAGES.flatSlidesEmerald },
  { id: 'flat-8', catalogue: 'flats', category: 'Slides', badge: 'NEW ARRIVAL', name: 'Sienna Cognac Leather Slide', price: 1799, priceDisplay: '₹1,799', profileLabel: 'Sole Profile', height: '12mm Molded Footbed', material: 'Burnished Cognac Vegetable-Tanned Leather', description: 'Minimalist burnished cognac leather slide with clean architectural edges.', image: IMAGES.flatSlidesCognac },
  { id: 'flat-9', catalogue: 'flats', category: 'T-Strap Flats', badge: "EDITOR'S PICK", name: 'Clara Olive T-Strap Flat', price: 1699, priceDisplay: '₹1,699', profileLabel: 'Sole Profile', height: '10mm Flexible Rubber-Crepe', material: 'Muted Olive Nappa Leather', description: 'Breathable olive nappa leather T-strap flat with antique brass buckle and cushioned footbed.', image: IMAGES.flatSandalOlive },
  { id: 'flat-10', catalogue: 'flats', category: 'Kolhapuri Flats', badge: 'BESTSELLER', name: 'Aanya Heritage Kolhapuri', price: 1599, priceDisplay: '₹1,599', profileLabel: 'Sole Profile', height: '12mm Artisanal Leather Sole', material: 'Hand-Braided Terracotta & Gold Leather', description: 'Artisanal Kolhapuri silhouette featuring traditional braided straps and whipstitched edges.', image: IMAGES.flatKolhapuriRust },
  { id: 'flat-11', catalogue: 'flats', category: 'Pointed-Toe Flats', badge: 'NEW ARRIVAL', name: 'Almond Toe Mesh Sling Flat', price: 2099, priceDisplay: '₹2,099', profileLabel: 'Sole Profile', height: '10mm Low Heel', material: 'Ivory Mesh & Calfskin', description: 'Elongated pointed-toe flat combining translucent mesh panels with structured leather.', image: IMAGES.flatMeshIvory },
  { id: 'flat-12', catalogue: 'flats', category: 'Satin Flats', badge: "EDITOR'S PICK", name: 'Rose Satin Ribbon Ballet', price: 1999, priceDisplay: '₹1,999', profileLabel: 'Sole Profile', height: '10mm Flexible Sole', material: 'Dusty Rose Silk Satin', description: 'Softly draped rose satin flat with wrap-around ankle ribbons for romantic styling.', image: IMAGES.flatBalletRose },
];

export const SHOES_CATEGORIES = [
  'Classic Sneakers',
  'Retro Sneakers',
  'Chunky Sneakers',
  'Platform Sneakers',
  'High-Top Sneakers',
  'Mesh Sneakers',
  'Slip-On Sneakers',
  'Penny Loafers',
  'Horsebit Loafers',
  'Suede Loafers',
  'Chunky Loafers',
  'Backless Loafers',
  'Formal Shoes',
  'Mary Janes',
] as const;

export const SHOES_PRODUCTS: ProductItem[] = [
  { id: 'shoe-1', catalogue: 'shoes', category: 'Classic Sneakers', badge: 'BESTSELLER', name: 'Louisa Crisp Court Sneaker', price: 2499, priceDisplay: '₹2,499', profileLabel: 'Sole Profile', height: '25mm Cupsole', material: 'Optic White Full-Grain Calfskin', description: 'Minimalist low-top court sneaker in optic white leather with tonal stitching.', image: IMAGES.shoeSneakerWhite },
  { id: 'shoe-2', catalogue: 'shoes', category: 'Retro Sneakers', badge: 'NEW ARRIVAL', name: 'Nora Sage Retro Runner', price: 2799, priceDisplay: '₹2,799', profileLabel: 'Sole Profile', height: '35mm Gum Sole', material: 'Muted Sage Suede & Breathable Mesh', description: 'Vintage-inspired low-profile runner in sage suede and cream mesh.', image: IMAGES.shoeChunkySage },
  { id: 'shoe-3', catalogue: 'shoes', category: 'Chunky Sneakers', badge: "EDITOR'S PICK", name: 'Mila Dusty Rose Chunky Sneaker', price: 3199, priceDisplay: '₹3,199', profileLabel: 'Sole Profile', height: '48mm Platform Tread', material: 'Dusty Rose & Mocha Nubuck', description: 'Architectural dusty rose and mocha nubuck trainer balancing bold proportions.', image: IMAGES.shoeChunkyBlush },
  { id: 'shoe-4', catalogue: 'shoes', category: 'Platform Sneakers', badge: 'BESTSELLER', name: 'Elevated Cream Platform Sneaker', price: 2899, priceDisplay: '₹2,899', profileLabel: 'Sole Profile', height: '42mm Flatform Sole', material: 'Optic White Calfskin', description: 'Crisp white leather sneaker elevated on a clean, cushioned platform cupsole.', image: IMAGES.shoeSneakerWhite },
  { id: 'shoe-5', catalogue: 'shoes', category: 'High-Top Sneakers', badge: 'NEW ARRIVAL', name: 'Canvas High-Top Trainer', price: 2999, priceDisplay: '₹2,999', profileLabel: 'Sole Profile', height: '28mm Rubber Sole', material: 'Warm Cream Canvas & Tan Suede', description: 'Structured ankle-covering high-top sneaker in cream canvas with tan suede paneling.', image: IMAGES.shoeSneakerHightop },
  { id: 'shoe-6', catalogue: 'shoes', category: 'Mesh Sneakers', badge: 'NEW ARRIVAL', name: 'Airy Sage Mesh Runner', price: 2699, priceDisplay: '₹2,699', profileLabel: 'Sole Profile', height: '38mm Cushioned Sole', material: 'Technical Mesh & Suede', description: 'Featherlight breathable mesh sneaker engineered for effortless all-day movement.', image: IMAGES.shoeChunkySage },
  { id: 'shoe-7', catalogue: 'shoes', category: 'Slip-On Sneakers', badge: "EDITOR'S PICK", name: 'Blush Suede Slip-On', price: 2399, priceDisplay: '₹2,399', profileLabel: 'Sole Profile', height: '24mm Rubber Cupsole', material: 'Dusty Rose Nubuck', description: 'Laceless slip-on sneaker in soft nubuck for quick weekend errands and travel.', image: IMAGES.shoeChunkyBlush },
  { id: 'shoe-8', catalogue: 'shoes', category: 'Penny Loafers', badge: 'BESTSELLER', name: 'Beatrice Bordeaux Penny Loafer', price: 2999, priceDisplay: '₹2,999', profileLabel: 'Sole Profile', height: '20mm Stacked Heel', material: 'Deep Burgundy Box-Calf Leather', description: 'Hand-sewn bordeaux leather penny loafer with classic apron stitching and leather lining.', image: IMAGES.shoeLoaferBurgundy },
  { id: 'shoe-9', catalogue: 'shoes', category: 'Horsebit Loafers', badge: "EDITOR'S PICK", name: 'Giselle Espresso Horsebit', price: 3199, priceDisplay: '₹3,199', profileLabel: 'Sole Profile', height: '18mm Low Heel', material: 'Espresso Suede & Brushed Gold Hardware', description: 'Velvety espresso suede loafer accented with a slender brushed gold horsebit.', image: IMAGES.shoeLoaferEspresso },
  { id: 'shoe-10', catalogue: 'shoes', category: 'Suede Loafers', badge: 'NEW ARRIVAL', name: 'Cocoa Soft Suede Loafer', price: 2799, priceDisplay: '₹2,799', profileLabel: 'Sole Profile', height: '15mm Flexible Sole', material: 'Chocolate Brown Italian Suede', description: 'Unlined soft suede loafer that molds effortlessly to the foot for tailored ease.', image: IMAGES.catShoes },
  { id: 'shoe-11', catalogue: 'shoes', category: 'Chunky Loafers', badge: 'BESTSELLER', name: 'Noir Lug-Sole Loafer', price: 3299, priceDisplay: '₹3,299', profileLabel: 'Sole Profile', height: '40mm Lugged Sole', material: 'Polished Black Calfskin', description: 'Bold lug-sole loafer pairing classic penny-strap tailoring with modern tread.', image: IMAGES.shoeFormalNoir },
  { id: 'shoe-12', catalogue: 'shoes', category: 'Backless Loafers', badge: 'NEW ARRIVAL', name: 'Bordeaux Mule Loafer', price: 2699, priceDisplay: '₹2,699', profileLabel: 'Sole Profile', height: '18mm Low Heel', material: 'Burgundy Smooth Calfskin', description: 'Slip-on backless loafer mule crafted for effortless transition from desk to dinner.', image: IMAGES.shoeLoaferBurgundy },
  { id: 'shoe-13', catalogue: 'shoes', category: 'Formal Shoes', badge: "EDITOR'S PICK", name: 'Eleanor Cognac Oxford', price: 3499, priceDisplay: '₹3,499', profileLabel: 'Sole Profile', height: '25mm Welted Heel', material: 'Burnished Cognac Calfskin', description: 'Heritage wingtip brogue oxford in burnished cognac calfskin with Goodyear-welted sole.', image: IMAGES.shoeFormalCognac },
  { id: 'shoe-14', catalogue: 'shoes', category: 'Mary Janes', badge: 'BESTSELLER', name: 'Claire Crimson Mary Jane', price: 2599, priceDisplay: '₹2,599', profileLabel: 'Sole Profile', height: '22mm Low Block', material: 'Deep Crimson Silk Velvet', description: 'Romantic almond-toe Mary Jane in plush crimson velvet with a pearl-buttoned instep strap.', image: IMAGES.shoeMaryjaneCrimson },
];

export const BOOTS_CATEGORIES = [
  'Ankle Boots',
  'Chelsea Boots',
  'Knee-High Boots',
  'Western Boots',
  'Combat Boots',
  'Platform Boots',
  'Sock Boots',
] as const;

export const BOOTS_PRODUCTS: ProductItem[] = [
  { id: 'boot-1', catalogue: 'boots', category: 'Ankle Boots', badge: 'BESTSELLER', name: 'Classic Ankle Boots', price: 3299, priceDisplay: '₹3,299', profileLabel: 'Shaft & Heel', height: '55mm Stacked Heel', material: 'Chestnut Full-Grain Calfskin', description: 'Minimal everyday ankle boots in supple chestnut leather with a sleek almond toe.', image: IMAGES.catBoots },
  { id: 'boot-2', catalogue: 'boots', category: 'Chelsea Boots', badge: "EDITOR'S PICK", name: 'Chelsea Boots', price: 3499, priceDisplay: '₹3,499', profileLabel: 'Shaft & Heel', height: '35mm Lugged Heel', material: 'Jet Black Polished Calfskin', description: 'Elastic side-panel design crafted in sleek black leather with tonal pull tabs.', image: IMAGES.bootChelseaNoir },
  { id: 'boot-3', catalogue: 'boots', category: 'Knee-High Boots', badge: 'NEW ARRIVAL', name: 'Knee-High Boots', price: 4299, priceDisplay: '₹4,299', profileLabel: 'Shaft & Heel', height: '60mm Sculpted Block', material: 'Burnished Cognac Saddle Leather', description: 'Elegant tall boots in burnished cognac leather with a structured shaft.', image: IMAGES.bootKneehighCognac },
  { id: 'boot-4', catalogue: 'boots', category: 'Western Boots', badge: 'NEW ARRIVAL', name: 'Western Cowboy Boots', price: 3999, priceDisplay: '₹3,999', profileLabel: 'Shaft & Heel', height: '50mm Cuban Heel', material: 'Sand Beige Italian Suede', description: 'Western-inspired pointed boots with subtle tonal stitching and angled Cuban heel.', image: IMAGES.bootWesternSuede },
  { id: 'boot-5', catalogue: 'boots', category: 'Combat Boots', badge: 'BESTSELLER', name: 'Combat Boots', price: 3499, priceDisplay: '₹3,499', profileLabel: 'Shaft & Heel', height: '40mm Commando Sole', material: 'Deep Olive Grained Leather', description: 'Edgy lace-up boots in deep olive leather grounded on a durable commando tread.', image: IMAGES.bootCombatOlive },
  { id: 'boot-6', catalogue: 'boots', category: 'Platform Boots', badge: "EDITOR'S PICK", name: 'Platform Boots', price: 3799, priceDisplay: '₹3,799', profileLabel: 'Shaft & Heel', height: '75mm Block / 25mm Platform', material: 'Espresso Box Calfskin', description: 'Elevated chunky sole ankle boot in rich espresso leather for effortless winter height.', image: IMAGES.bootPlatformEspresso },
  { id: 'boot-7', catalogue: 'boots', category: 'Sock Boots', badge: 'NEW ARRIVAL', name: 'Heeled Sock Boots', price: 3499, priceDisplay: '₹3,499', profileLabel: 'Shaft & Heel', height: '70mm Slim Heel', material: 'Burgundy Ribbed Stretch Knit', description: 'Fitted silhouette with a sleek heel in deep burgundy stretch knit for second-skin comfort.', image: IMAGES.bootSockBurgundy },
  { id: 'boot-8', catalogue: 'boots', category: 'Knee-High Boots', badge: "EDITOR'S PICK", name: 'Over-the-Knee Boots', price: 4799, priceDisplay: '₹4,799', profileLabel: 'Shaft & Heel', height: '65mm Block Heel', material: 'Espresso Stretch Suede', description: 'Statement thigh-high silhouette in velvety espresso suede with an effortless inner zip.', image: IMAGES.bootKneehighCognac },
];

export const ALL_PRODUCTS: ProductItem[] = [
  ...HEELS_PRODUCTS,
  ...FLATS_PRODUCTS,
  ...SHOES_PRODUCTS,
  ...BOOTS_PRODUCTS,
];

export const COLLECTIONS_DATA: CollectionItem[] = [
  {
    id: 'col-1',
    name: 'The Office Edit',
    subtitle: 'Pumps · Kitten Heels · Loafers',
    badge: "EDITOR'S PICK",
    description: 'Tailored silhouettes from ₹1,999 to ₹2,999—pointed pumps, 45mm kitten heels, and polished horsebit loafers built for boardroom poise.',
    image: IMAGES.heelKitten,
    alt: 'The Office Edit — Pumps, kitten heels, and loafers',
    targetPage: 'heels',
  },
  {
    id: 'col-2',
    name: 'After Dark',
    subtitle: 'Stilettos · Metallic · Crystal',
    badge: 'BESTSELLER',
    description: 'Reflective silver stilettos, rhinestone pumps, and high-shine evening heels crafted for midnight entrances.',
    image: IMAGES.heelMetallicSilver,
    alt: 'After Dark — Stilettos, metallic heels, and crystal heels',
    targetPage: 'heels',
  },
  {
    id: 'col-3',
    name: 'The Minimalist Edit',
    subtitle: 'Nude Pumps · Ballet Flats · Sandals',
    badge: 'NEW ARRIVAL',
    description: 'Clean architectural lines in sand-nude court heels, classic ballet flats, and unhurried leather sandals.',
    image: IMAGES.heelDorsayNude,
    alt: 'The Minimalist Edit — Nude pumps, ballet flats, and simple sandals',
    targetPage: 'flats',
  },
  {
    id: 'col-4',
    name: 'The Wedding Edit',
    subtitle: 'Pearl Heels · Embellished · Strappy',
    badge: "EDITOR'S PICK",
    description: 'Luminous champagne pearls, golden strappy sandals, and silk bow pumps designed for celebration.',
    image: IMAGES.heelCrystalChampagne,
    alt: 'The Wedding Edit — Pearl heels, embellished sandals, and strappy heels',
    targetPage: 'heels',
  },
  {
    id: 'col-5',
    name: 'Weekend Essentials',
    subtitle: 'Sneakers · Slides · Casual Flats',
    badge: 'BESTSELLER',
    description: 'Crisp white court sneakers, woven leather slides, and breathable mesh runners for effortless off-duty days.',
    image: IMAGES.shoeSneakerWhite,
    alt: 'Weekend Essentials — Sneakers, slides, and casual flats',
    targetPage: 'shoes',
  },
  {
    id: 'col-6',
    name: 'The Statement Edit',
    subtitle: 'Sculptural · Feather · Platforms',
    badge: 'NEW ARRIVAL',
    description: 'Artistic geometric heels, dramatic feather trims, and bold platforms for unapologetic editorial presence.',
    image: IMAGES.heelSculpturalGold,
    alt: 'The Statement Edit — Sculptural heels, feather heels, and bold platforms',
    targetPage: 'heels',
  },
  {
    id: 'col-7',
    name: 'Everyday Luxury',
    subtitle: 'Slingbacks · Mules · Block Heels',
    badge: "EDITOR'S PICK",
    description: 'Burnished cognac slingbacks, suede backless mules, and sculpted block heels made for daily indulgence.',
    image: IMAGES.heelMuleTerracotta,
    alt: 'Everyday Luxury — Slingbacks, mules, and block heels',
    targetPage: 'heels',
  },
];

export const JOURNAL_HEEL_TYPES: JournalHeelTypeCard[] = [
  { title: 'Stiletto Heels', description: 'Recognised by their long, thin heels, stilettos are associated with glamour and formal fashion.', image: IMAGES.heelStiletto, filterCategory: 'Stiletto Heels' },
  { title: 'Block Heels', description: 'Featuring wider heels, they provide additional stability and are popular for everyday and office wear.', image: IMAGES.heelBlock, filterCategory: 'Block Heels' },
  { title: 'Kitten Heels', description: 'These have shorter heels and offer a subtle, sophisticated appearance.', image: IMAGES.heelKitten, filterCategory: 'Kitten Heels' },
  { title: 'Platform Heels', description: 'Designed with elevated front soles, platform heels create additional height and a bold fashion statement.', image: IMAGES.heelPlatform, filterCategory: 'Platform Heels' },
  { title: 'Wedge Heels', description: 'Unlike traditional heels, wedges have a continuous sole that supports the foot.', image: IMAGES.heelWedgeEspadrille, filterCategory: 'Wedge Heels' },
  { title: 'Slingback Heels', description: 'These feature a strap around the back of the heel and are a popular choice for elegant outfits.', image: IMAGES.heelSlingback, filterCategory: 'Slingback Heels' },
  { title: 'Mary Jane Heels', description: 'Recognised by their signature strap across the foot, they combine vintage inspiration with contemporary fashion.', image: IMAGES.heelMaryjaneBlack, filterCategory: 'Mary Jane Heels' },
  { title: 'Sculptural Heels', description: 'These feature artistic and unconventional heel shapes, turning footwear into a statement piece.', image: IMAGES.heelSculpturalGold, filterCategory: 'Sculptural Heels' },
];

export const RELATED_STORIES: RelatedStoryCard[] = [
  {
    kicker: 'High Heels Originally Made for Men',
    title: 'Why Were High Heels Originally Made for Men?',
    description: 'From Persian cavalry stirrups to European royal courts, explore the masculine origins of elevated footwear.',
    cta: 'Explore Heels',
    targetPage: 'heels',
  },
  {
    kicker: 'Stilettos vs Block Heels',
    title: 'Stilettos vs Block Heels: Understanding the Difference',
    description: 'Comparing silhouette, weight distribution, and styling occasions between slender stilettos and architectural block heels.',
    cta: 'View Block Heels',
    targetPage: 'heels',
    targetCategory: 'Block Heels',
  },
  {
    kicker: "Evolution of Women's Footwear",
    title: "The Evolution of Women's Footwear Through the Decades",
    description: "How hemlines, city walking, and modern tailoring shaped today's flats, loafers, and heels.",
    cta: 'View Flats & Shoes',
    targetPage: 'flats',
  },
  {
    kicker: "High Heels in Women's Fashion",
    title: 'How High Heels Became a Symbol of Feminine Fashion',
    description: 'Tracing the cultural shift after the 18th century that turned heels into an icon of feminine elegance.',
    cta: 'Curated Collections',
    targetPage: 'collections',
  },
  {
    kicker: 'Types of Heels',
    title: '10 Different Types of Heels Every Woman Should Know',
    description: 'A practical visual guide to stilettos, kitten heels, slingbacks, wedges, platforms, and sculptural silhouettes.',
    cta: 'See All 20 Heel Styles',
    targetPage: 'heels',
  },
];
