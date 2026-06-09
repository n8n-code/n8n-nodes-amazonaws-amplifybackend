import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Clone Backend",
					"value": "Clone Backend",
					"action": "Clone Backend",
					"description": "This operation clones an existing backend.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/backend/{{$parameter[\"appId\"]}}/environments/{{$parameter[\"backendEnvironmentName\"]}}/clone"
						}
					}
				},
				{
					"name": "Create Backend",
					"value": "Create Backend",
					"action": "Create Backend",
					"description": "This operation creates a backend for an Amplify app. Backends are automatically created at the time of app creation.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/backend"
						}
					}
				},
				{
					"name": "Create Backend API",
					"value": "Create Backend API",
					"action": "Create Backend API",
					"description": "Creates a new backend API resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/backend/{{$parameter[\"appId\"]}}/api"
						}
					}
				},
				{
					"name": "Create Backend Auth",
					"value": "Create Backend Auth",
					"action": "Create Backend Auth",
					"description": "Creates a new backend authentication resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/backend/{{$parameter[\"appId\"]}}/auth"
						}
					}
				},
				{
					"name": "Create Backend Config",
					"value": "Create Backend Config",
					"action": "Create Backend Config",
					"description": "Creates a config object for a backend.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/backend/{{$parameter[\"appId\"]}}/config"
						}
					}
				},
				{
					"name": "Create Backend Storage",
					"value": "Create Backend Storage",
					"action": "Create Backend Storage",
					"description": "Creates a backend storage resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/backend/{{$parameter[\"appId\"]}}/storage"
						}
					}
				},
				{
					"name": "Create Token",
					"value": "Create Token",
					"action": "Create Token",
					"description": "Generates a one-time challenge code to authenticate a user into your Amplify Admin UI.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/backend/{{$parameter[\"appId\"]}}/challenge"
						}
					}
				},
				{
					"name": "Delete Backend",
					"value": "Delete Backend",
					"action": "Delete Backend",
					"description": "Removes an existing environment from your Amplify project.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/backend/{{$parameter[\"appId\"]}}/environments/{{$parameter[\"backendEnvironmentName\"]}}/remove"
						}
					}
				},
				{
					"name": "Delete Backend API",
					"value": "Delete Backend API",
					"action": "Delete Backend API",
					"description": "Deletes an existing backend API resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/backend/{{$parameter[\"appId\"]}}/api/{{$parameter[\"backendEnvironmentName\"]}}/remove"
						}
					}
				},
				{
					"name": "Delete Backend Auth",
					"value": "Delete Backend Auth",
					"action": "Delete Backend Auth",
					"description": "Deletes an existing backend authentication resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/backend/{{$parameter[\"appId\"]}}/auth/{{$parameter[\"backendEnvironmentName\"]}}/remove"
						}
					}
				},
				{
					"name": "Delete Backend Storage",
					"value": "Delete Backend Storage",
					"action": "Delete Backend Storage",
					"description": "Removes the specified backend storage resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/backend/{{$parameter[\"appId\"]}}/storage/{{$parameter[\"backendEnvironmentName\"]}}/remove"
						}
					}
				},
				{
					"name": "Delete Token",
					"value": "Delete Token",
					"action": "Delete Token",
					"description": "Deletes the challenge token based on the given appId and sessionId.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/backend/{{$parameter[\"appId\"]}}/challenge/{{$parameter[\"sessionId\"]}}/remove"
						}
					}
				},
				{
					"name": "Generate Backend API Models",
					"value": "Generate Backend API Models",
					"action": "Generate Backend API Models",
					"description": "Generates a model schema for an existing backend API resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/backend/{{$parameter[\"appId\"]}}/api/{{$parameter[\"backendEnvironmentName\"]}}/generateModels"
						}
					}
				},
				{
					"name": "Get Backend",
					"value": "Get Backend",
					"action": "Get Backend",
					"description": "Provides project-level details for your Amplify UI project.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/backend/{{$parameter[\"appId\"]}}/details"
						}
					}
				},
				{
					"name": "Get Backend API",
					"value": "Get Backend API",
					"action": "Get Backend API",
					"description": "Gets the details for a backend API.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/backend/{{$parameter[\"appId\"]}}/api/{{$parameter[\"backendEnvironmentName\"]}}/details"
						}
					}
				},
				{
					"name": "Get Backend API Models",
					"value": "Get Backend API Models",
					"action": "Get Backend API Models",
					"description": "Gets a model introspection schema for an existing backend API resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/backend/{{$parameter[\"appId\"]}}/api/{{$parameter[\"backendEnvironmentName\"]}}/getModels"
						}
					}
				},
				{
					"name": "Get Backend Auth",
					"value": "Get Backend Auth",
					"action": "Get Backend Auth",
					"description": "Gets a backend auth details.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/backend/{{$parameter[\"appId\"]}}/auth/{{$parameter[\"backendEnvironmentName\"]}}/details"
						}
					}
				},
				{
					"name": "Get Backend Job",
					"value": "Get Backend Job",
					"action": "Get Backend Job",
					"description": "Returns information about a specific job.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/backend/{{$parameter[\"appId\"]}}/job/{{$parameter[\"backendEnvironmentName\"]}}/{{$parameter[\"jobId\"]}}"
						}
					}
				},
				{
					"name": "Update Backend Job",
					"value": "Update Backend Job",
					"action": "Update Backend Job",
					"description": "Updates a specific job.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/backend/{{$parameter[\"appId\"]}}/job/{{$parameter[\"backendEnvironmentName\"]}}/{{$parameter[\"jobId\"]}}"
						}
					}
				},
				{
					"name": "Get Backend Storage",
					"value": "Get Backend Storage",
					"action": "Get Backend Storage",
					"description": "Gets details for a backend storage resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/backend/{{$parameter[\"appId\"]}}/storage/{{$parameter[\"backendEnvironmentName\"]}}/details"
						}
					}
				},
				{
					"name": "Get Token",
					"value": "Get Token",
					"action": "Get Token",
					"description": "Gets the challenge token based on the given appId and sessionId.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/backend/{{$parameter[\"appId\"]}}/challenge/{{$parameter[\"sessionId\"]}}"
						}
					}
				},
				{
					"name": "Import Backend Auth",
					"value": "Import Backend Auth",
					"action": "Import Backend Auth",
					"description": "Imports an existing backend authentication resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/backend/{{$parameter[\"appId\"]}}/auth/{{$parameter[\"backendEnvironmentName\"]}}/import"
						}
					}
				},
				{
					"name": "Import Backend Storage",
					"value": "Import Backend Storage",
					"action": "Import Backend Storage",
					"description": "Imports an existing backend storage resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/backend/{{$parameter[\"appId\"]}}/storage/{{$parameter[\"backendEnvironmentName\"]}}/import"
						}
					}
				},
				{
					"name": "List Backend Jobs",
					"value": "List Backend Jobs",
					"action": "List Backend Jobs",
					"description": "Lists the jobs for the backend of an Amplify app.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/backend/{{$parameter[\"appId\"]}}/job/{{$parameter[\"backendEnvironmentName\"]}}"
						}
					}
				},
				{
					"name": "List S 3 Buckets",
					"value": "List S 3 Buckets",
					"action": "List S 3 Buckets",
					"description": "The list of S3 buckets in your account.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/s3Buckets"
						}
					}
				},
				{
					"name": "Remove All Backends",
					"value": "Remove All Backends",
					"action": "Remove All Backends",
					"description": "Removes all backend environments from your Amplify project.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/backend/{{$parameter[\"appId\"]}}/remove"
						}
					}
				},
				{
					"name": "Remove Backend Config",
					"value": "Remove Backend Config",
					"action": "Remove Backend Config",
					"description": "Removes the AWS resources required to access the Amplify Admin UI.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/backend/{{$parameter[\"appId\"]}}/config/remove"
						}
					}
				},
				{
					"name": "Update Backend API",
					"value": "Update Backend API",
					"action": "Update Backend API",
					"description": "Updates an existing backend API resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/backend/{{$parameter[\"appId\"]}}/api/{{$parameter[\"backendEnvironmentName\"]}}"
						}
					}
				},
				{
					"name": "Update Backend Auth",
					"value": "Update Backend Auth",
					"action": "Update Backend Auth",
					"description": "Updates an existing backend authentication resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/backend/{{$parameter[\"appId\"]}}/auth/{{$parameter[\"backendEnvironmentName\"]}}"
						}
					}
				},
				{
					"name": "Update Backend Config",
					"value": "Update Backend Config",
					"action": "Update Backend Config",
					"description": "Updates the AWS resources required to access the Amplify Admin UI.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/backend/{{$parameter[\"appId\"]}}/config/update"
						}
					}
				},
				{
					"name": "Update Backend Storage",
					"value": "Update Backend Storage",
					"action": "Update Backend Storage",
					"description": "Updates an existing backend storage resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/backend/{{$parameter[\"appId\"]}}/storage/{{$parameter[\"backendEnvironmentName\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /backend/{appId}/environments/{backendEnvironmentName}/clone",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Clone Backend"
					]
				}
			}
		},
		{
			"displayName": "App Id",
			"name": "appId",
			"required": true,
			"description": "The app ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Clone Backend"
					]
				}
			}
		},
		{
			"displayName": "Backend Environment Name",
			"name": "backendEnvironmentName",
			"required": true,
			"description": "The name of the backend environment.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Clone Backend"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Target Environment Name",
			"name": "targetEnvironmentName",
			"type": "string",
			"default": "",
			"description": "The name of the destination backend environment to be created.",
			"routing": {
				"send": {
					"property": "targetEnvironmentName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Clone Backend"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Clone Backend"
					]
				}
			}
		},
		{
			"displayName": "POST /backend",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Backend"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "App Id",
			"name": "appId",
			"type": "string",
			"default": "",
			"description": "The app ID.",
			"routing": {
				"send": {
					"property": "appId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Backend"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "App Name",
			"name": "appName",
			"type": "string",
			"default": "",
			"description": "The name of the app.",
			"routing": {
				"send": {
					"property": "appName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Backend"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Backend Environment Name",
			"name": "backendEnvironmentName",
			"type": "string",
			"default": "",
			"description": "The name of the backend environment.",
			"routing": {
				"send": {
					"property": "backendEnvironmentName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Backend"
					]
				}
			}
		},
		{
			"displayName": "Resource Config",
			"name": "resourceConfig",
			"type": "json",
			"default": "{}",
			"description": "Defines the resource configuration for the data model in your Amplify project.",
			"routing": {
				"send": {
					"property": "resourceConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Backend"
					]
				}
			}
		},
		{
			"displayName": "Resource Name",
			"name": "resourceName",
			"type": "string",
			"default": "",
			"description": "The name of the resource.",
			"routing": {
				"send": {
					"property": "resourceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Backend"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Backend"
					]
				}
			}
		},
		{
			"displayName": "POST /backend/{appId}/api",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Backend API"
					]
				}
			}
		},
		{
			"displayName": "App Id",
			"name": "appId",
			"required": true,
			"description": "The app ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Backend API"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Backend Environment Name",
			"name": "backendEnvironmentName",
			"type": "string",
			"default": "",
			"description": "The name of the backend environment.",
			"routing": {
				"send": {
					"property": "backendEnvironmentName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Backend API"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Config",
			"name": "resourceConfig",
			"type": "json",
			"default": "{\n  \"AdditionalAuthTypes\": [\n    {\n      \"Mode\": {},\n      \"Settings\": {}\n    }\n  ],\n  \"ApiName\": {},\n  \"ConflictResolution\": {},\n  \"DefaultAuthType\": {},\n  \"Service\": {},\n  \"TransformSchema\": {}\n}",
			"description": "The resource config for the data model, configured as a part of the Amplify project.",
			"routing": {
				"send": {
					"property": "resourceConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Backend API"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Name",
			"name": "resourceName",
			"type": "string",
			"default": "",
			"description": "The name of this resource.",
			"routing": {
				"send": {
					"property": "resourceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Backend API"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Backend API"
					]
				}
			}
		},
		{
			"displayName": "POST /backend/{appId}/auth",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Backend Auth"
					]
				}
			}
		},
		{
			"displayName": "App Id",
			"name": "appId",
			"required": true,
			"description": "The app ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Backend Auth"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Backend Environment Name",
			"name": "backendEnvironmentName",
			"type": "string",
			"default": "",
			"description": "The name of the backend environment.",
			"routing": {
				"send": {
					"property": "backendEnvironmentName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Backend Auth"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Config",
			"name": "resourceConfig",
			"type": "json",
			"default": "{\n  \"IdentityPoolConfigs\": {},\n  \"Service\": {},\n  \"UserPoolConfigs\": {}\n}",
			"description": "Defines the resource configuration when creating an auth resource in your Amplify project.",
			"routing": {
				"send": {
					"property": "resourceConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Backend Auth"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Name",
			"name": "resourceName",
			"type": "string",
			"default": "",
			"description": "The name of this resource.",
			"routing": {
				"send": {
					"property": "resourceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Backend Auth"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Backend Auth"
					]
				}
			}
		},
		{
			"displayName": "POST /backend/{appId}/config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Backend Config"
					]
				}
			}
		},
		{
			"displayName": "App Id",
			"name": "appId",
			"required": true,
			"description": "The app ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Backend Config"
					]
				}
			}
		},
		{
			"displayName": "Backend Manager App Id",
			"name": "backendManagerAppId",
			"type": "string",
			"default": "",
			"description": "The app ID for the backend manager.",
			"routing": {
				"send": {
					"property": "backendManagerAppId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Backend Config"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Backend Config"
					]
				}
			}
		},
		{
			"displayName": "POST /backend/{appId}/storage",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Backend Storage"
					]
				}
			}
		},
		{
			"displayName": "App Id",
			"name": "appId",
			"required": true,
			"description": "The app ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Backend Storage"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Backend Environment Name",
			"name": "backendEnvironmentName",
			"type": "string",
			"default": "",
			"description": "The name of the backend environment.",
			"routing": {
				"send": {
					"property": "backendEnvironmentName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Backend Storage"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Config",
			"name": "resourceConfig",
			"type": "json",
			"default": "{\n  \"Permissions\": {},\n  \"ServiceName\": {}\n}",
			"description": "The resource configuration for creating backend storage.",
			"routing": {
				"send": {
					"property": "resourceConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Backend Storage"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Name",
			"name": "resourceName",
			"type": "string",
			"default": "",
			"description": "The name of the storage resource.",
			"routing": {
				"send": {
					"property": "resourceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Backend Storage"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Backend Storage"
					]
				}
			}
		},
		{
			"displayName": "POST /backend/{appId}/challenge",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Token"
					]
				}
			}
		},
		{
			"displayName": "App Id",
			"name": "appId",
			"required": true,
			"description": "The app ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Token"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Token"
					]
				}
			}
		},
		{
			"displayName": "POST /backend/{appId}/environments/{backendEnvironmentName}/remove",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Backend"
					]
				}
			}
		},
		{
			"displayName": "App Id",
			"name": "appId",
			"required": true,
			"description": "The app ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Backend"
					]
				}
			}
		},
		{
			"displayName": "Backend Environment Name",
			"name": "backendEnvironmentName",
			"required": true,
			"description": "The name of the backend environment.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Backend"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Backend"
					]
				}
			}
		},
		{
			"displayName": "POST /backend/{appId}/api/{backendEnvironmentName}/remove",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Backend API"
					]
				}
			}
		},
		{
			"displayName": "App Id",
			"name": "appId",
			"required": true,
			"description": "The app ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Backend API"
					]
				}
			}
		},
		{
			"displayName": "Backend Environment Name",
			"name": "backendEnvironmentName",
			"required": true,
			"description": "The name of the backend environment.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Backend API"
					]
				}
			}
		},
		{
			"displayName": "Resource Config",
			"name": "resourceConfig",
			"type": "json",
			"default": "{\n  \"AdditionalAuthTypes\": [\n    {\n      \"Mode\": {},\n      \"Settings\": {}\n    }\n  ],\n  \"ApiName\": {},\n  \"ConflictResolution\": {},\n  \"DefaultAuthType\": {},\n  \"Service\": {},\n  \"TransformSchema\": {}\n}",
			"description": "The resource config for the data model, configured as a part of the Amplify project.",
			"routing": {
				"send": {
					"property": "resourceConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Backend API"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Name",
			"name": "resourceName",
			"type": "string",
			"default": "",
			"description": "The name of this resource.",
			"routing": {
				"send": {
					"property": "resourceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Backend API"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Backend API"
					]
				}
			}
		},
		{
			"displayName": "POST /backend/{appId}/auth/{backendEnvironmentName}/remove",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Backend Auth"
					]
				}
			}
		},
		{
			"displayName": "App Id",
			"name": "appId",
			"required": true,
			"description": "The app ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Backend Auth"
					]
				}
			}
		},
		{
			"displayName": "Backend Environment Name",
			"name": "backendEnvironmentName",
			"required": true,
			"description": "The name of the backend environment.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Backend Auth"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Name",
			"name": "resourceName",
			"type": "string",
			"default": "",
			"description": "The name of this resource.",
			"routing": {
				"send": {
					"property": "resourceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Backend Auth"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Backend Auth"
					]
				}
			}
		},
		{
			"displayName": "POST /backend/{appId}/storage/{backendEnvironmentName}/remove",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Backend Storage"
					]
				}
			}
		},
		{
			"displayName": "App Id",
			"name": "appId",
			"required": true,
			"description": "The app ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Backend Storage"
					]
				}
			}
		},
		{
			"displayName": "Backend Environment Name",
			"name": "backendEnvironmentName",
			"required": true,
			"description": "The name of the backend environment.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Backend Storage"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Name",
			"name": "resourceName",
			"type": "string",
			"default": "",
			"description": "The name of the storage resource.",
			"routing": {
				"send": {
					"property": "resourceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Backend Storage"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Service Name",
			"name": "serviceName",
			"type": "options",
			"default": "S3",
			"description": "The name of the storage service.",
			"options": [
				{
					"name": "S 3",
					"value": "S3"
				}
			],
			"routing": {
				"send": {
					"property": "serviceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Backend Storage"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Backend Storage"
					]
				}
			}
		},
		{
			"displayName": "POST /backend/{appId}/challenge/{sessionId}/remove",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Token"
					]
				}
			}
		},
		{
			"displayName": "App Id",
			"name": "appId",
			"required": true,
			"description": "The app ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Token"
					]
				}
			}
		},
		{
			"displayName": "Session Id",
			"name": "sessionId",
			"required": true,
			"description": "The session ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Token"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Token"
					]
				}
			}
		},
		{
			"displayName": "POST /backend/{appId}/api/{backendEnvironmentName}/generateModels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Generate Backend API Models"
					]
				}
			}
		},
		{
			"displayName": "App Id",
			"name": "appId",
			"required": true,
			"description": "The app ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Generate Backend API Models"
					]
				}
			}
		},
		{
			"displayName": "Backend Environment Name",
			"name": "backendEnvironmentName",
			"required": true,
			"description": "The name of the backend environment.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Generate Backend API Models"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Name",
			"name": "resourceName",
			"type": "string",
			"default": "",
			"description": "The name of this resource.",
			"routing": {
				"send": {
					"property": "resourceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Generate Backend API Models"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Generate Backend API Models"
					]
				}
			}
		},
		{
			"displayName": "POST /backend/{appId}/details",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Backend"
					]
				}
			}
		},
		{
			"displayName": "App Id",
			"name": "appId",
			"required": true,
			"description": "The app ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Backend"
					]
				}
			}
		},
		{
			"displayName": "Backend Environment Name",
			"name": "backendEnvironmentName",
			"type": "string",
			"default": "",
			"description": "The name of the backend environment.",
			"routing": {
				"send": {
					"property": "backendEnvironmentName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Backend"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Backend"
					]
				}
			}
		},
		{
			"displayName": "POST /backend/{appId}/api/{backendEnvironmentName}/details",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Backend API"
					]
				}
			}
		},
		{
			"displayName": "App Id",
			"name": "appId",
			"required": true,
			"description": "The app ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Backend API"
					]
				}
			}
		},
		{
			"displayName": "Backend Environment Name",
			"name": "backendEnvironmentName",
			"required": true,
			"description": "The name of the backend environment.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Backend API"
					]
				}
			}
		},
		{
			"displayName": "Resource Config",
			"name": "resourceConfig",
			"type": "json",
			"default": "{\n  \"AdditionalAuthTypes\": [\n    {\n      \"Mode\": {},\n      \"Settings\": {}\n    }\n  ],\n  \"ApiName\": {},\n  \"ConflictResolution\": {},\n  \"DefaultAuthType\": {},\n  \"Service\": {},\n  \"TransformSchema\": {}\n}",
			"description": "The resource config for the data model, configured as a part of the Amplify project.",
			"routing": {
				"send": {
					"property": "resourceConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Backend API"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Name",
			"name": "resourceName",
			"type": "string",
			"default": "",
			"description": "The name of this resource.",
			"routing": {
				"send": {
					"property": "resourceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Backend API"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Backend API"
					]
				}
			}
		},
		{
			"displayName": "POST /backend/{appId}/api/{backendEnvironmentName}/getModels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Backend API Models"
					]
				}
			}
		},
		{
			"displayName": "App Id",
			"name": "appId",
			"required": true,
			"description": "The app ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Backend API Models"
					]
				}
			}
		},
		{
			"displayName": "Backend Environment Name",
			"name": "backendEnvironmentName",
			"required": true,
			"description": "The name of the backend environment.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Backend API Models"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Name",
			"name": "resourceName",
			"type": "string",
			"default": "",
			"description": "The name of this resource.",
			"routing": {
				"send": {
					"property": "resourceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Backend API Models"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Backend API Models"
					]
				}
			}
		},
		{
			"displayName": "POST /backend/{appId}/auth/{backendEnvironmentName}/details",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Backend Auth"
					]
				}
			}
		},
		{
			"displayName": "App Id",
			"name": "appId",
			"required": true,
			"description": "The app ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Backend Auth"
					]
				}
			}
		},
		{
			"displayName": "Backend Environment Name",
			"name": "backendEnvironmentName",
			"required": true,
			"description": "The name of the backend environment.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Backend Auth"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Name",
			"name": "resourceName",
			"type": "string",
			"default": "",
			"description": "The name of this resource.",
			"routing": {
				"send": {
					"property": "resourceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Backend Auth"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Backend Auth"
					]
				}
			}
		},
		{
			"displayName": "GET /backend/{appId}/job/{backendEnvironmentName}/{jobId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Backend Job"
					]
				}
			}
		},
		{
			"displayName": "App Id",
			"name": "appId",
			"required": true,
			"description": "The app ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Backend Job"
					]
				}
			}
		},
		{
			"displayName": "Backend Environment Name",
			"name": "backendEnvironmentName",
			"required": true,
			"description": "The name of the backend environment.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Backend Job"
					]
				}
			}
		},
		{
			"displayName": "Job Id",
			"name": "jobId",
			"required": true,
			"description": "The ID for the job.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Backend Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Backend Job"
					]
				}
			}
		},
		{
			"displayName": "POST /backend/{appId}/job/{backendEnvironmentName}/{jobId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Backend Job"
					]
				}
			}
		},
		{
			"displayName": "App Id",
			"name": "appId",
			"required": true,
			"description": "The app ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Backend Job"
					]
				}
			}
		},
		{
			"displayName": "Backend Environment Name",
			"name": "backendEnvironmentName",
			"required": true,
			"description": "The name of the backend environment.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Backend Job"
					]
				}
			}
		},
		{
			"displayName": "Job Id",
			"name": "jobId",
			"required": true,
			"description": "The ID for the job.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Backend Job"
					]
				}
			}
		},
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "string",
			"default": "",
			"description": "Filters the list of response objects to include only those with the specified operation name.",
			"routing": {
				"send": {
					"property": "operation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Backend Job"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "string",
			"default": "",
			"description": "Filters the list of response objects to include only those with the specified status.",
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Backend Job"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Backend Job"
					]
				}
			}
		},
		{
			"displayName": "POST /backend/{appId}/storage/{backendEnvironmentName}/details",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Backend Storage"
					]
				}
			}
		},
		{
			"displayName": "App Id",
			"name": "appId",
			"required": true,
			"description": "The app ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Backend Storage"
					]
				}
			}
		},
		{
			"displayName": "Backend Environment Name",
			"name": "backendEnvironmentName",
			"required": true,
			"description": "The name of the backend environment.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Backend Storage"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Name",
			"name": "resourceName",
			"type": "string",
			"default": "",
			"description": "The name of the storage resource.",
			"routing": {
				"send": {
					"property": "resourceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Backend Storage"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Backend Storage"
					]
				}
			}
		},
		{
			"displayName": "GET /backend/{appId}/challenge/{sessionId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Token"
					]
				}
			}
		},
		{
			"displayName": "App Id",
			"name": "appId",
			"required": true,
			"description": "The app ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Token"
					]
				}
			}
		},
		{
			"displayName": "Session Id",
			"name": "sessionId",
			"required": true,
			"description": "The session ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Token"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Token"
					]
				}
			}
		},
		{
			"displayName": "POST /backend/{appId}/auth/{backendEnvironmentName}/import",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Backend Auth"
					]
				}
			}
		},
		{
			"displayName": "App Id",
			"name": "appId",
			"required": true,
			"description": "The app ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Backend Auth"
					]
				}
			}
		},
		{
			"displayName": "Backend Environment Name",
			"name": "backendEnvironmentName",
			"required": true,
			"description": "The name of the backend environment.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Backend Auth"
					]
				}
			}
		},
		{
			"displayName": "Identity Pool Id",
			"name": "identityPoolId",
			"type": "string",
			"default": "",
			"description": "The ID of the Amazon Cognito identity pool.",
			"routing": {
				"send": {
					"property": "identityPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Backend Auth"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Native Client Id",
			"name": "nativeClientId",
			"type": "string",
			"default": "",
			"description": "The ID of the Amazon Cognito native client.",
			"routing": {
				"send": {
					"property": "nativeClientId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Backend Auth"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "User Pool Id",
			"name": "userPoolId",
			"type": "string",
			"default": "",
			"description": "The ID of the Amazon Cognito user pool.",
			"routing": {
				"send": {
					"property": "userPoolId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Backend Auth"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Web Client Id",
			"name": "webClientId",
			"type": "string",
			"default": "",
			"description": "The ID of the Amazon Cognito web client.",
			"routing": {
				"send": {
					"property": "webClientId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Backend Auth"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Backend Auth"
					]
				}
			}
		},
		{
			"displayName": "POST /backend/{appId}/storage/{backendEnvironmentName}/import",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Backend Storage"
					]
				}
			}
		},
		{
			"displayName": "App Id",
			"name": "appId",
			"required": true,
			"description": "The app ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Backend Storage"
					]
				}
			}
		},
		{
			"displayName": "Backend Environment Name",
			"name": "backendEnvironmentName",
			"required": true,
			"description": "The name of the backend environment.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Backend Storage"
					]
				}
			}
		},
		{
			"displayName": "Bucket Name",
			"name": "bucketName",
			"type": "string",
			"default": "",
			"description": "The name of the S3 bucket.",
			"routing": {
				"send": {
					"property": "bucketName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Backend Storage"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Service Name",
			"name": "serviceName",
			"type": "options",
			"default": "S3",
			"description": "The name of the storage service.",
			"options": [
				{
					"name": "S 3",
					"value": "S3"
				}
			],
			"routing": {
				"send": {
					"property": "serviceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Backend Storage"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Import Backend Storage"
					]
				}
			}
		},
		{
			"displayName": "POST /backend/{appId}/job/{backendEnvironmentName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Backend Jobs"
					]
				}
			}
		},
		{
			"displayName": "App Id",
			"name": "appId",
			"required": true,
			"description": "The app ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Backend Jobs"
					]
				}
			}
		},
		{
			"displayName": "Backend Environment Name",
			"name": "backendEnvironmentName",
			"required": true,
			"description": "The name of the backend environment.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Backend Jobs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "MaxResults",
			"description": "Pagination limit",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "MaxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Backend Jobs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "NextToken",
			"description": "Pagination token",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "NextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Backend Jobs"
					]
				}
			}
		},
		{
			"displayName": "Job Id",
			"name": "jobId",
			"type": "string",
			"default": "",
			"description": "The ID for the job.",
			"routing": {
				"send": {
					"property": "jobId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Backend Jobs"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"type": "number",
			"default": 0,
			"description": "The maximum number of results that you want in the response.",
			"routing": {
				"send": {
					"property": "maxResults",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Backend Jobs"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "The token for the next set of results.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Backend Jobs"
					]
				}
			}
		},
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "string",
			"default": "",
			"description": "Filters the list of response objects to include only those with the specified operation name.",
			"routing": {
				"send": {
					"property": "operation",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Backend Jobs"
					]
				}
			}
		},
		{
			"displayName": "Status",
			"name": "status",
			"type": "string",
			"default": "",
			"description": "Filters the list of response objects to include only those with the specified status.",
			"routing": {
				"send": {
					"property": "status",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Backend Jobs"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Backend Jobs"
					]
				}
			}
		},
		{
			"displayName": "POST /s3Buckets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List S 3 Buckets"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"type": "string",
			"default": "",
			"description": "Reserved for future use.",
			"routing": {
				"send": {
					"property": "nextToken",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List S 3 Buckets"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List S 3 Buckets"
					]
				}
			}
		},
		{
			"displayName": "POST /backend/{appId}/remove",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove All Backends"
					]
				}
			}
		},
		{
			"displayName": "App Id",
			"name": "appId",
			"required": true,
			"description": "The app ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove All Backends"
					]
				}
			}
		},
		{
			"displayName": "Clean Amplify App",
			"name": "cleanAmplifyApp",
			"type": "boolean",
			"default": true,
			"description": "Cleans up the Amplify Console app if this value is set to true.",
			"routing": {
				"send": {
					"property": "cleanAmplifyApp",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove All Backends"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove All Backends"
					]
				}
			}
		},
		{
			"displayName": "POST /backend/{appId}/config/remove",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Backend Config"
					]
				}
			}
		},
		{
			"displayName": "App Id",
			"name": "appId",
			"required": true,
			"description": "The app ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Backend Config"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Remove Backend Config"
					]
				}
			}
		},
		{
			"displayName": "POST /backend/{appId}/api/{backendEnvironmentName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Backend API"
					]
				}
			}
		},
		{
			"displayName": "App Id",
			"name": "appId",
			"required": true,
			"description": "The app ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Backend API"
					]
				}
			}
		},
		{
			"displayName": "Backend Environment Name",
			"name": "backendEnvironmentName",
			"required": true,
			"description": "The name of the backend environment.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Backend API"
					]
				}
			}
		},
		{
			"displayName": "Resource Config",
			"name": "resourceConfig",
			"type": "json",
			"default": "{\n  \"AdditionalAuthTypes\": [\n    {\n      \"Mode\": {},\n      \"Settings\": {}\n    }\n  ],\n  \"ApiName\": {},\n  \"ConflictResolution\": {},\n  \"DefaultAuthType\": {},\n  \"Service\": {},\n  \"TransformSchema\": {}\n}",
			"description": "The resource config for the data model, configured as a part of the Amplify project.",
			"routing": {
				"send": {
					"property": "resourceConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Backend API"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Name",
			"name": "resourceName",
			"type": "string",
			"default": "",
			"description": "The name of this resource.",
			"routing": {
				"send": {
					"property": "resourceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Backend API"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Backend API"
					]
				}
			}
		},
		{
			"displayName": "POST /backend/{appId}/auth/{backendEnvironmentName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Backend Auth"
					]
				}
			}
		},
		{
			"displayName": "App Id",
			"name": "appId",
			"required": true,
			"description": "The app ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Backend Auth"
					]
				}
			}
		},
		{
			"displayName": "Backend Environment Name",
			"name": "backendEnvironmentName",
			"required": true,
			"description": "The name of the backend environment.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Backend Auth"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Config",
			"name": "resourceConfig",
			"type": "json",
			"default": "{\n  \"IdentityPoolConfigs\": {},\n  \"Service\": {},\n  \"UserPoolConfigs\": {}\n}",
			"description": "Defines the resource configuration when updating an authentication resource in your Amplify project.",
			"routing": {
				"send": {
					"property": "resourceConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Backend Auth"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Name",
			"name": "resourceName",
			"type": "string",
			"default": "",
			"description": "The name of this resource.",
			"routing": {
				"send": {
					"property": "resourceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Backend Auth"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Backend Auth"
					]
				}
			}
		},
		{
			"displayName": "POST /backend/{appId}/config/update",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Backend Config"
					]
				}
			}
		},
		{
			"displayName": "App Id",
			"name": "appId",
			"required": true,
			"description": "The app ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Backend Config"
					]
				}
			}
		},
		{
			"displayName": "Login Auth Config",
			"name": "loginAuthConfig",
			"type": "json",
			"default": "{\n  \"AwsCognitoRegion\": {},\n  \"AwsUserPoolsId\": {},\n  \"AwsUserPoolsWebClientId\": {}\n}",
			"description": "The request object for this operation.",
			"routing": {
				"send": {
					"property": "loginAuthConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Backend Config"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Backend Config"
					]
				}
			}
		},
		{
			"displayName": "POST /backend/{appId}/storage/{backendEnvironmentName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Backend Storage"
					]
				}
			}
		},
		{
			"displayName": "App Id",
			"name": "appId",
			"required": true,
			"description": "The app ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Backend Storage"
					]
				}
			}
		},
		{
			"displayName": "Backend Environment Name",
			"name": "backendEnvironmentName",
			"required": true,
			"description": "The name of the backend environment.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Backend Storage"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Config",
			"name": "resourceConfig",
			"type": "json",
			"default": "{\n  \"Permissions\": {\n    \"Authenticated\": {},\n    \"UnAuthenticated\": {}\n  },\n  \"ServiceName\": {}\n}",
			"description": "The resource configuration for updating backend storage.",
			"routing": {
				"send": {
					"property": "resourceConfig",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Backend Storage"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Resource Name",
			"name": "resourceName",
			"type": "string",
			"default": "",
			"description": "The name of the storage resource.",
			"routing": {
				"send": {
					"property": "resourceName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Backend Storage"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Backend Storage"
					]
				}
			}
		},
];
