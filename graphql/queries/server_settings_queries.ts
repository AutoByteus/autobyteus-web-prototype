import gql from 'graphql-tag'

export const GET_SERVER_SETTINGS = gql`
  query GetServerSettings {
    getServerSettings {
      __typename
      key
      value
      description
      isEditable
      isDeletable
    }
    getEffectiveStreamingContentFlushIntervalMs
  }
`

export const ACTIVE_SEARCH_PROVIDER = gql`
  query ActiveSearchProvider { activeSearchProvider }
`

export const GET_SEARCH_CONFIG = gql`
  query GetSearchConfig {
    getSearchConfig {
      provider
      vaultHealth
      instructionCode
      serperStorageState
      serpapiStorageState
      vertexAiSearchStorageState
      vertexAiSearchServingConfig
    }
  }
`
