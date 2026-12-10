<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Sala;

class SalaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $nomes = [
            'SALA' => [
                'Mat_L_Estat', '416A_L', '420B_L', 'DES_151B', 'EDI_Mez 1', 'EDI_Mez 5', 'EE_636C_L', 'EME_27', 'LC_632B_L', 'MEC_214_L',
                'QUI_1231B_L', 'TEC_Redes', 'TEC_Info2', 'TEC_Projetos', 'TEC_Info 1', 'Bio_435C', 'Bio_452C', 'Fis/Mat_442C', 'Fis_439C', 'Fis_441C',
                'Fis_443C', 'Fis_447C', 'Fis_464C', 'Mat_614A', 'Qui_448C_L', 'Qui_466C', 'COCHTEC_SV', 'Arte_627B', 'Ling_437C', '413A',
                '415A', '423A', '610A', '612A', '615A', '616A', '617A', '618A', '619A', '621B',
                '624B', '626B', '628B', '629B', '631B', '642C', 'Mini1', 'Mini2', 'Mini3', 'Mini4',
                'Mini5', 'DES_223', 'DES_225', 'DES_227', 'DES_229', 'DES_231', 'DES_233', 'DES_235', 'DES_425B', 'DES_428B',
                'DES_LEPED', 'EDI_147B_L', 'EDI_Mini', 'EDI_Mez 2', 'EDI_Mez 3', 'EDI_Mez 4', 'EDI_Mez 6', 'EDI_Pav1', 'EDI_Pav2', 'EDI_Pav3',
                'EDI_Pav_Ele', 'EDI_Pav_Hidro1', 'EDI_PFA', 'EE_623A', 'EE_634C', 'EE_635C', 'EE_637C', 'EE_638C', 'EE_638L', 'EE_640C',
                'EE_640L', 'EE_641C', 'EE_643C', 'EE_16STC_L', 'EME_10_Mini', 'EME_11', 'EME_12', 'EME_13', 'EME_15', 'EME_16',
                'EME_20A', 'EME_21', 'EME_22', 'EME_23', 'EME_26', 'EME_31', 'EME_32', 'EME_951A', 'EME_953A', 'EME_957A_M',
                'EME_A10_Solda', 'EME_A10_Torn', 'EME_A11_Fres', 'EME_A13_Man', 'EME_A14_MáqTH', 'EME_A15_MáqIE', 'EME_A16_Transf', 'EME_A40_MáqElét', 'EME_LSolda', 'EME_A20_Manut',
                'EME_S10', 'EME_20B', 'EME_10', 'EQ_148B', 'EQ_816A', 'EQ_817B', 'IFMaker', 'LC_630B', 'MEC_212_SA', 'MEC_214_SA',
                'MEC_216_SA', 'MEC_218_SA', 'MEC_Pavilhão', 'MEC_CNC', 'MPET_321_B3',
                'MPET_323B', 'MPET_325B', 'MPET_327_S1', 'QUI_1215A_L', 'QUI_1216A_L', 'QUI_1217A_L', 'QUI_1219A_L', 'QUI_1221A_L', 'QUI_1221B_M', 'QUI_1223A_L',
                'QUI_1223B_L', 'QUI_1224B_L', 'QUI_1225A_L', 'QUI_1227B_L', 'TEC_Desenho', 'TEC_SP', 'TEC_Auto_Pred', 'TEC_Ele2', 'TEC_IE3', 'TEC_IE1',
                'TEC_Trafo', 'TEC_Med', 'TEC_MAQ1', 'TEC_IE2', 'TEC_AI', 'TEC_EI', 'TEC_Ele1', 'TEC_Mini', 'TEC_ST1', 'TEC_MAQ2',
                'TEC_ED',
            ],
            'LAB' => [
                'EDI_Lab Inf', 'TEL_Lab10', 'TSI_Lab 1', 'TSI_Lab 2', 'TSI_Lab 3', 'TSI_Lab 4', 'TSI_Lab 5', 'TSI_Lab 6', 'MEC_214_Lab Metro', 'MEC_Lab Elet',
                'TEL_Lab1', 'TEL_Lab2', 'TEL_Lab3', 'TEL_Lab4', 'TEL_Lab5', 'TEL_Lab6', 'TEL_Lab7', 'TEL_Lab8', 'TEL_Lab9', 'TEL_Lab11',
                'TEL_Lab12', 'TSA_Lab_Águas', 'TRO_Lab1', 'TRO_Lab2', 'TRO_Lab3', 'TRO_Lab4', 'TRO_Lab5', 'TRO_Lab6', 'TRO_Lab7', 'TRO_Lab8',
                'TRO_Lab9', 'TRO_Lab10', 'TRO_Lab11', 'TRO_Lab12', 'TRO_Lab14', 'TRO_Lab15', 'TRO_Lab16', 'TSA_Lab Hidráulica',
            ],
        ];

        $numero = 100;

        foreach ($nomes as $tipo => $lista) {
            foreach ($lista as $nome) {
                Sala::updateOrCreate(
                    ['numero' => sprintf('%03d', $numero++)],
                    [
                        'nome' => $nome,
                        'capacidade' => null,
                        'tipo_sala' => $tipo,
                    ],
                );
            }
        }
    }
}
