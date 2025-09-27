import numpy as np
import pandas as pd

def clean_and_clip(df_in):
    df = df_in.copy()

    df.loc[df['N_kg_per_ha'] < 0, 'N_kg_per_ha'] = np.nan
    df.loc[df['env_temp_c'] < 0, 'env_temp_c'] = np.nan
    df.loc[df['env_humidity_percent'] > 100, 'env_humidity_percent'] = np.nan

    for col in df.select_dtypes(include=['float64', 'int64']).columns:
        Q1 = df[col].quantile(0.25)
        Q3 = df[col].quantile(0.75)
        IQR = Q3 - Q1
        lower = Q1 - 1.5 * IQR
        upper = Q3 + 1.5 * IQR
        df.loc[(df[col] < lower) | (df[col] > upper), col] = np.nan

    return df


def feature_engineer(df_in):
    """Add engineered features and return a new DataFrame copy."""
    df = df_in.copy()

    df['N_plus_P'] = df['N_kg_per_ha'] + df['P_kg_per_ha']
    df['P_over_N'] = df['P_kg_per_ha'] / (df['N_kg_per_ha'] + 1e-6)
    df['K_over_N'] = df['K_kg_per_ha'] / (df['N_kg_per_ha'] + 1e-6)

    df['env_minus_soil_temp'] = df['env_temp_c'] - df['soil_temp_c']
    df['env_minus_soil_humidity'] = df['env_humidity_percent'] - \
        df['soil_humidity_percent']

    df['env_pollution_log'] = np.log1p(df['env_pollution_ppm'])
    df['light_log'] = np.log1p(df['light_intensity_lux'])

    df['alt_bucket'] = pd.cut(df['altitude_m'], bins=[-1, 100, 300, 600, 1000, 5000],
                              labels=['very_low', 'low', 'med', 'high', 'very_high'])

    season_map = {s.lower(): i for i, s in enumerate(
        ['summer', 'monsoon', 'winter', 'spring', 'autumn'])}
    df['season_enc'] = df['season'].astype(str).str.lower().map(season_map)

    return df